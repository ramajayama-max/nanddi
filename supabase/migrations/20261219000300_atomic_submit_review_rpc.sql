-- ============================================================================
-- Migration: 20261219000300_atomic_submit_review_rpc.sql
-- Project:   Nanddi Portal — Anonymous Student Reviews
-- Purpose:   Single-transaction atomic rate limiting (per-IP + global flood cap),
--            duplicate-content check, and pending review insertion called ONLY
--            by the submit-review Edge Function using service_role.
--
-- Security notes:
--   - SECURITY INVOKER (does not bypass RLS for arbitrary callers).
--   - EXECUTE revoked from PUBLIC, anon, and authenticated; granted strictly
--     to service_role.
--   - Advisory locks acquired in sorted deterministic order to eliminate both
--     concurrent rate-limit bypasses and deadlocks.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.submit_review_atomic(
  p_ip_hash text,
  p_content_hash text,
  p_department text,
  p_academic_year text,
  p_category text,
  p_rating smallint,
  p_feedback text,
  p_hourly_limit integer DEFAULT 3,
  p_daily_limit integer DEFAULT 10,
  p_duplicate_window_hours integer DEFAULT 24,
  p_global_hourly_limit integer DEFAULT 100
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_ip_lock_key text;
  v_dup_lock_key text;
  v_first_lock text;
  v_second_lock text;
  v_now timestamptz := now();
  v_global_hourly_count integer;
  v_hourly_count integer;
  v_daily_count integer;
  v_oldest_hourly timestamptz;
  v_oldest_daily timestamptz;
  v_oldest_global timestamptz;
  v_dup_exists boolean;
  v_retry_after integer;
  v_review_id uuid;
  v_created_at timestamptz;
BEGIN
  -- 1. Validate caller parameters
  IF p_ip_hash IS NULL OR char_length(p_ip_hash) < 32 OR char_length(p_ip_hash) > 128 THEN
    RAISE EXCEPTION 'Invalid IP hash parameter.' USING ERRCODE = '22023';
  END IF;
  IF p_content_hash IS NULL OR char_length(p_content_hash) < 32 OR char_length(p_content_hash) > 128 THEN
    RAISE EXCEPTION 'Invalid content hash parameter.' USING ERRCODE = '22023';
  END IF;
  IF p_hourly_limit < 1 OR p_daily_limit < 1 OR p_duplicate_window_hours < 1 OR p_global_hourly_limit < 1 THEN
    RAISE EXCEPTION 'Invalid rate-limit configuration.' USING ERRCODE = '22023';
  END IF;

  -- 2. Acquire deterministic, sorted transaction-scoped advisory locks
  --    (global -> sorted ip/dup) to prevent race conditions and deadlocks.
  PERFORM pg_advisory_xact_lock(hashtextextended('review_global_window', 0));

  v_ip_lock_key := 'review_ip:' || p_ip_hash;
  v_dup_lock_key := 'review_dup:' || p_content_hash;

  IF v_ip_lock_key <= v_dup_lock_key THEN
    v_first_lock := v_ip_lock_key;
    v_second_lock := v_dup_lock_key;
  ELSE
    v_first_lock := v_dup_lock_key;
    v_second_lock := v_ip_lock_key;
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended(v_first_lock, 0));
  IF v_second_lock <> v_first_lock THEN
    PERFORM pg_advisory_xact_lock(hashtextextended(v_second_lock, 0));
  END IF;

  -- 3. Opportunistic bounded cleanup of rate-limit records older than 7 days
  DELETE FROM private.review_rate_limits
  WHERE id IN (
    SELECT id
    FROM private.review_rate_limits
    WHERE created_at < v_now - interval '7 days'
    LIMIT 200
  );

  -- 4. Global hourly flood cap (safety valve even across distributed IPs)
  SELECT COUNT(*)::integer, MIN(created_at)
    INTO v_global_hourly_count, v_oldest_global
  FROM private.review_rate_limits
  WHERE created_at >= v_now - interval '1 hour';

  IF v_global_hourly_count >= p_global_hourly_limit THEN
    v_retry_after := GREATEST(
      60,
      CEIL(EXTRACT(EPOCH FROM ((v_oldest_global + interval '1 hour') - v_now)))::integer
    );
    RETURN jsonb_build_object(
      'ok', false,
      'code', 'rate_limited_global',
      'retry_after_seconds', v_retry_after
    );
  END IF;

  -- 5. Per-IP-hash hourly limit
  SELECT COUNT(*)::integer, MIN(created_at)
    INTO v_hourly_count, v_oldest_hourly
  FROM private.review_rate_limits
  WHERE ip_hash = p_ip_hash
    AND created_at >= v_now - interval '1 hour';

  IF v_hourly_count >= p_hourly_limit THEN
    v_retry_after := GREATEST(
      1,
      CEIL(EXTRACT(EPOCH FROM ((v_oldest_hourly + interval '1 hour') - v_now)))::integer
    );
    RETURN jsonb_build_object(
      'ok', false,
      'code', 'rate_limited_hourly',
      'retry_after_seconds', v_retry_after
    );
  END IF;

  -- 6. Per-IP-hash 24-hour limit
  SELECT COUNT(*)::integer, MIN(created_at)
    INTO v_daily_count, v_oldest_daily
  FROM private.review_rate_limits
  WHERE ip_hash = p_ip_hash
    AND created_at >= v_now - interval '24 hours';

  IF v_daily_count >= p_daily_limit THEN
    v_retry_after := GREATEST(
      1,
      CEIL(EXTRACT(EPOCH FROM ((v_oldest_daily + interval '24 hours') - v_now)))::integer
    );
    RETURN jsonb_build_object(
      'ok', false,
      'code', 'rate_limited_daily',
      'retry_after_seconds', v_retry_after
    );
  END IF;

  -- 7. Duplicate submission guard (identical normalized category + feedback)
  SELECT EXISTS (
    SELECT 1
    FROM private.review_rate_limits
    WHERE content_hash = p_content_hash
      AND created_at >= v_now - make_interval(hours => p_duplicate_window_hours)
  ) INTO v_dup_exists;

  IF v_dup_exists THEN
    RETURN jsonb_build_object(
      'ok', false,
      'code', 'duplicate_submission',
      'retry_after_seconds', p_duplicate_window_hours * 3600
    );
  END IF;

  -- 8. Insert anonymous pending review (trigger also enforces status='pending')
  INSERT INTO public.reviews (
    department,
    academic_year,
    category,
    rating,
    feedback,
    status
  ) VALUES (
    p_department,
    p_academic_year,
    p_category,
    p_rating,
    btrim(p_feedback),
    'pending'
  )
  RETURNING id, created_at INTO v_review_id, v_created_at;

  -- 9. Record rate-limit event atomically in the same transaction
  INSERT INTO private.review_rate_limits (ip_hash, content_hash, created_at)
  VALUES (p_ip_hash, p_content_hash, v_now);

  RETURN jsonb_build_object(
    'ok', true,
    'id', v_review_id,
    'status', 'pending',
    'created_at', v_created_at
  );
END;
$$;

REVOKE ALL ON FUNCTION public.submit_review_atomic(
  text, text, text, text, text, smallint, text, integer, integer, integer, integer
) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.submit_review_atomic(
  text, text, text, text, text, smallint, text, integer, integer, integer, integer
) TO service_role;

COMMENT ON FUNCTION public.submit_review_atomic(
  text, text, text, text, text, smallint, text, integer, integer, integer, integer
) IS
  'service_role-only atomic transaction combining advisory-locked global/per-IP rate limits, duplicate detection, and pending anonymous review insert.';

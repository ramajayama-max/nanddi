-- ============================================================================
-- Migration: 20261219000200_reviews_rls_and_grants.sql
-- Project:   Nanddi Portal — Anonymous Student Reviews
-- Purpose:   Enforce strict least-privilege GRANT/REVOKE rules, RLS on
--            public.reviews, safe aggregate RPC (replacing the broken
--            security_invoker view), and strictly authorized admin-only
--            SECURITY DEFINER RPCs for all moderation operations.
--
-- Security fixes applied:
--   [Finding 1] Neither anon nor authenticated can SELECT internal columns
--               (status, moderation_note, moderated_by, moderated_at,
--               updated_at) or execute direct INSERT / UPDATE / DELETE.
--               Even private schema USAGE is NOT granted to anon/authenticated.
--   [Finding 2] Removed approved_review_stats view (which referenced ungranted
--               status column) and replaced it with public.get_approved_review_stats().
--   [Finding 3] All administrative reads/approves/rejects/deletes/audit reads
--               run exclusively through SECURITY DEFINER RPCs that verify
--               private.is_admin(), with fixed search_path = '' and strict checks.
--   [Finding 5] private.moderation_audit_log is strictly append-only via
--               trigger; neither anon, authenticated, nor service_role can
--               modify or delete audit entries directly.
-- ============================================================================

-- 1. Enable RLS on public.reviews
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- 2. Lock down schema private completely from anon and authenticated
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL TABLES IN SCHEMA private FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA private FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.is_admin() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.enforce_review_moderation_rules() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.log_review_moderation() FROM PUBLIC, anon, authenticated;

-- Append-only enforcement on audit log even against service_role API calls
REVOKE ALL ON TABLE private.moderation_audit_log FROM PUBLIC, anon, authenticated, service_role;

-- service_role only needs rate-limit & review table access for submit_review_atomic RPC
GRANT USAGE ON SCHEMA private TO service_role;
GRANT SELECT, INSERT, DELETE ON TABLE private.review_rate_limits TO service_role;
GRANT USAGE, SELECT ON SEQUENCE private.review_rate_limits_id_seq TO service_role;

-- 3. Strict column-level least-privilege grants on public.reviews
REVOKE ALL ON TABLE public.reviews FROM PUBLIC, anon, authenticated;

-- BOTH anon AND ordinary authenticated users may ONLY read safe public columns.
-- status, moderation_note, moderated_by, moderated_at, updated_at are NOT granted.
-- Direct INSERT / UPDATE / DELETE are NOT granted to anon or authenticated.
GRANT SELECT (
  id,
  department,
  academic_year,
  category,
  rating,
  feedback,
  created_at
) ON TABLE public.reviews TO anon, authenticated;

GRANT ALL ON TABLE public.reviews TO service_role;

-- 4. Drop legacy objects / policies idempotently
DROP VIEW IF EXISTS public.approved_review_stats;
DROP POLICY IF EXISTS reviews_anon_select_approved ON public.reviews;
DROP POLICY IF EXISTS reviews_authenticated_select ON public.reviews;
DROP POLICY IF EXISTS reviews_public_select_approved ON public.reviews;
DROP POLICY IF EXISTS reviews_admin_update ON public.reviews;
DROP POLICY IF EXISTS reviews_admin_delete ON public.reviews;

-- Single direct-table RLS policy: public (anon & authenticated) may read ONLY approved rows.
-- All admin access to pending/rejected rows & internal columns goes through admin_* RPCs.
CREATE POLICY reviews_public_select_approved
  ON public.reviews
  FOR SELECT
  TO anon, authenticated
  USING (status = 'approved');

-- NOTE: Intentionally NO direct INSERT, UPDATE, or DELETE RLS policies for
-- anon or authenticated.

-- 5. Safe public aggregate RPC (replaces security_invoker view)
--    Returns ONLY published_count and average_rating of approved reviews.
--    Never exposes pending/rejected records or individual row details.
CREATE OR REPLACE FUNCTION public.get_approved_review_stats()
RETURNS TABLE (
  published_count integer,
  average_rating numeric
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    COUNT(*)::integer AS published_count,
    CASE
      WHEN COUNT(*) = 0 THEN NULL
      ELSE ROUND(AVG(r.rating)::numeric, 2)
    END AS average_rating
  FROM public.reviews r
  WHERE r.status = 'approved';
$$;

REVOKE ALL ON FUNCTION public.get_approved_review_stats() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_approved_review_stats() TO anon, authenticated;

COMMENT ON FUNCTION public.get_approved_review_stats() IS
  'Publicly callable aggregate returning only count and average rating of approved anonymous reviews.';

-- 6. Admin authorization probe RPC (for UI state only; real security is inside each RPC)
CREATE OR REPLACE FUNCTION public.admin_check_access()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT (SELECT private.is_admin());
$$;

REVOKE ALL ON FUNCTION public.admin_check_access() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_check_access() TO authenticated;

-- 7. Admin RPC: list reviews by status (pending / approved / rejected / all)
CREATE OR REPLACE FUNCTION public.admin_list_reviews(
  p_status text DEFAULT NULL,
  p_limit integer DEFAULT 50,
  p_offset integer DEFAULT 0
)
RETURNS TABLE (
  id uuid,
  department text,
  academic_year text,
  category text,
  rating smallint,
  feedback text,
  status text,
  moderation_note text,
  moderated_by uuid,
  moderated_at timestamptz,
  created_at timestamptz,
  updated_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT (SELECT private.is_admin()) THEN
    RAISE EXCEPTION 'Forbidden: administrator access required.'
      USING ERRCODE = '42501';
  END IF;

  IF p_status IS NOT NULL AND p_status NOT IN ('pending', 'approved', 'rejected') THEN
    RAISE EXCEPTION 'Invalid status filter.'
      USING ERRCODE = '22023';
  END IF;

  IF p_offset IS NULL OR p_offset < 0 THEN
    RAISE EXCEPTION 'Invalid offset.'
      USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  SELECT
    r.id,
    r.department,
    r.academic_year,
    r.category,
    r.rating,
    r.feedback,
    r.status,
    r.moderation_note,
    r.moderated_by,
    r.moderated_at,
    r.created_at,
    r.updated_at
  FROM public.reviews r
  WHERE p_status IS NULL OR r.status = p_status
  ORDER BY r.created_at DESC
  LIMIT LEAST(GREATEST(COALESCE(p_limit, 50), 1), 100)
  OFFSET p_offset;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_list_reviews(text, integer, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_reviews(text, integer, integer) TO authenticated;

-- 8. Admin RPC: approve a review
CREATE OR REPLACE FUNCTION public.admin_approve_review(
  p_review_id uuid,
  p_moderation_note text DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  status text,
  moderation_note text,
  moderated_by uuid,
  moderated_at timestamptz,
  updated_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_note text;
BEGIN
  IF NOT (SELECT private.is_admin()) THEN
    RAISE EXCEPTION 'Forbidden: administrator access required.'
      USING ERRCODE = '42501';
  END IF;

  IF p_review_id IS NULL THEN
    RAISE EXCEPTION 'Review ID is required.'
      USING ERRCODE = '22023';
  END IF;

  v_note := NULLIF(btrim(p_moderation_note), '');
  IF v_note IS NOT NULL AND char_length(v_note) > 500 THEN
    RAISE EXCEPTION 'Moderation note must be 500 characters or fewer.'
      USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  UPDATE public.reviews r
  SET
    status = 'approved',
    moderation_note = COALESCE(v_note, r.moderation_note)
  WHERE r.id = p_review_id
  RETURNING
    r.id,
    r.status,
    r.moderation_note,
    r.moderated_by,
    r.moderated_at,
    r.updated_at;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Review not found.'
      USING ERRCODE = 'P0002';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_approve_review(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_approve_review(uuid, text) TO authenticated;

-- 9. Admin RPC: reject a review
CREATE OR REPLACE FUNCTION public.admin_reject_review(
  p_review_id uuid,
  p_moderation_note text DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  status text,
  moderation_note text,
  moderated_by uuid,
  moderated_at timestamptz,
  updated_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_note text;
BEGIN
  IF NOT (SELECT private.is_admin()) THEN
    RAISE EXCEPTION 'Forbidden: administrator access required.'
      USING ERRCODE = '42501';
  END IF;

  IF p_review_id IS NULL THEN
    RAISE EXCEPTION 'Review ID is required.'
      USING ERRCODE = '22023';
  END IF;

  v_note := NULLIF(btrim(p_moderation_note), '');
  IF v_note IS NOT NULL AND char_length(v_note) > 500 THEN
    RAISE EXCEPTION 'Moderation note must be 500 characters or fewer.'
      USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  UPDATE public.reviews r
  SET
    status = 'rejected',
    moderation_note = COALESCE(v_note, r.moderation_note)
  WHERE r.id = p_review_id
  RETURNING
    r.id,
    r.status,
    r.moderation_note,
    r.moderated_by,
    r.moderated_at,
    r.updated_at;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Review not found.'
      USING ERRCODE = 'P0002';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_reject_review(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_reject_review(uuid, text) TO authenticated;

-- 10. Admin RPC: delete a review (single clean 'deleted' audit event survives deletion)
CREATE OR REPLACE FUNCTION public.admin_delete_review(
  p_review_id uuid,
  p_moderation_note text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_note text;
  v_deleted_id uuid;
BEGIN
  IF NOT (SELECT private.is_admin()) THEN
    RAISE EXCEPTION 'Forbidden: administrator access required.'
      USING ERRCODE = '42501';
  END IF;

  IF p_review_id IS NULL THEN
    RAISE EXCEPTION 'Review ID is required.'
      USING ERRCODE = '22023';
  END IF;

  v_note := NULLIF(btrim(p_moderation_note), '');
  IF v_note IS NOT NULL AND char_length(v_note) > 500 THEN
    RAISE EXCEPTION 'Deletion note must be 500 characters or fewer.'
      USING ERRCODE = '22023';
  END IF;

  IF v_note IS NOT NULL THEN
    PERFORM set_config('app.delete_reason', v_note, true);
  END IF;

  DELETE FROM public.reviews r
  WHERE r.id = p_review_id
  RETURNING r.id INTO v_deleted_id;

  IF v_deleted_id IS NULL THEN
    RAISE EXCEPTION 'Review not found.'
      USING ERRCODE = 'P0002';
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'deleted_id', v_deleted_id
  );
END;
$$;

REVOKE ALL ON FUNCTION public.admin_delete_review(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_delete_review(uuid, text) TO authenticated;

-- 11. Admin RPC: read persistent moderation audit log (includes deleted reviews)
CREATE OR REPLACE FUNCTION public.admin_list_moderation_audit_log(
  p_limit integer DEFAULT 100,
  p_offset integer DEFAULT 0
)
RETURNS TABLE (
  id bigint,
  review_id uuid,
  action text,
  previous_status text,
  new_status text,
  department text,
  academic_year text,
  category text,
  rating smallint,
  moderation_note text,
  actor_user_id uuid,
  created_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT (SELECT private.is_admin()) THEN
    RAISE EXCEPTION 'Forbidden: administrator access required.'
      USING ERRCODE = '42501';
  END IF;

  IF p_offset IS NULL OR p_offset < 0 THEN
    RAISE EXCEPTION 'Invalid offset.'
      USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  SELECT
    l.id,
    l.review_id,
    l.action,
    l.previous_status,
    l.new_status,
    l.department,
    l.academic_year,
    l.category,
    l.rating,
    l.moderation_note,
    l.actor_user_id,
    l.created_at
  FROM private.moderation_audit_log l
  ORDER BY l.created_at DESC
  LIMIT LEAST(GREATEST(COALESCE(p_limit, 100), 1), 200)
  OFFSET p_offset;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_list_moderation_audit_log(integer, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_moderation_audit_log(integer, integer) TO authenticated;

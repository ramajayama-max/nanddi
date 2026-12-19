-- ============================================================================
-- Migration: 20261219000100_create_reviews_schema.sql
-- Project:   Nanddi Portal — Anonymous Student Reviews
-- Purpose:   Create non-exposed private schema, public.reviews table with
--            exact allowlist CHECK constraints, indexes, private admin/rate-
--            limit/audit tables, and immutable moderation + audit triggers.
-- Notes:     - Every student submission is strictly anonymous (no display_name,
--              no is_anonymous, no consent_given, no IP/email/user-agent).
--            - Submissions are never labelled "verified student".
--            - Review manually in Supabase Dashboard SQL Editor before running.
-- ============================================================================

-- 1. Non-exposed schema for admin membership, rate limits, and audit trail
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon, authenticated;

-- 2. Public reviews table (RLS & strict column-level grants in migration 002)
CREATE TABLE IF NOT EXISTS public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department text NOT NULL,
  academic_year text NOT NULL,
  category text NOT NULL,
  rating smallint NOT NULL,
  feedback text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  moderation_note text NULL,
  moderated_by uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  moderated_at timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Idempotent CHECK constraints matching exact portal allowlists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_department_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_department_check CHECK (
        department IN (
          'B.E. Biomedical Engineering',
          'B.E. Civil Engineering',
          'B.E. Computer Science and Engineering',
          'B.E. CSE (AI & ML)',
          'B.E. CSE (Cyber Security)',
          'B.E. Electronics and Communication Engineering',
          'B.E. Electrical and Electronics Engineering',
          'B.E. Mechatronics Engineering',
          'B.E. Mechanical Engineering',
          'B.Tech. Biotechnology',
          'B.Tech. Artificial Intelligence and Data Science',
          'B.Tech. Information Technology',
          'M.E. / MBA / MCA / Ph.D.'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_academic_year_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_academic_year_check CHECK (
        academic_year IN (
          'I Year',
          'II Year',
          'III Year',
          'IV Year',
          'PG / Alumni'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_category_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_category_check CHECK (
        category IN (
          'Naandi Foundation',
          'Mahindra Pride Classroom',
          'PALS',
          'Programme Trainers',
          'Teaching Methodology',
          'Overall Event Experience'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_rating_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_rating_check CHECK (rating BETWEEN 1 AND 5);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_feedback_length_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_feedback_length_check CHECK (
        char_length(btrim(feedback)) BETWEEN 15 AND 2000
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_status_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_status_check CHECK (
        status IN ('pending', 'approved', 'rejected')
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'reviews_moderation_note_length_check'
      AND conrelid = 'public.reviews'::regclass
  ) THEN
    ALTER TABLE public.reviews
      ADD CONSTRAINT reviews_moderation_note_length_check CHECK (
        moderation_note IS NULL OR char_length(moderation_note) <= 500
      );
  END IF;
END $$;

COMMENT ON TABLE public.reviews IS
  'Anonymous student feedback submissions. Public callers see approved rows and safe columns only; submissions are never described as verified students.';

-- 4. Performance indexes
CREATE INDEX IF NOT EXISTS reviews_approved_created_at_idx
  ON public.reviews (created_at DESC)
  WHERE status = 'approved';

CREATE INDEX IF NOT EXISTS reviews_approved_category_created_at_idx
  ON public.reviews (category, created_at DESC)
  WHERE status = 'approved';

CREATE INDEX IF NOT EXISTS reviews_approved_rating_created_at_idx
  ON public.reviews (rating DESC, created_at DESC)
  WHERE status = 'approved';

CREATE INDEX IF NOT EXISTS reviews_status_created_at_idx
  ON public.reviews (status, created_at DESC);

CREATE INDEX IF NOT EXISTS reviews_moderated_by_idx
  ON public.reviews (moderated_by)
  WHERE moderated_by IS NOT NULL;

-- 5. Private table: explicitly provisioned administrator accounts
--    No public signup; admin UUIDs are inserted manually via SQL Editor after
--    creating the user in Supabase Dashboard -> Authentication -> Users.
CREATE TABLE IF NOT EXISTS private.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  note text NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Private table: hashed IP & content-hash rate limiting (no raw IPs stored)
CREATE TABLE IF NOT EXISTS private.review_rate_limits (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ip_hash text NOT NULL CHECK (char_length(ip_hash) BETWEEN 32 AND 128),
  content_hash text NOT NULL CHECK (char_length(content_hash) BETWEEN 32 AND 128),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS review_rate_limits_ip_created_idx
  ON private.review_rate_limits (ip_hash, created_at DESC);

CREATE INDEX IF NOT EXISTS review_rate_limits_content_created_idx
  ON private.review_rate_limits (content_hash, created_at DESC);

CREATE INDEX IF NOT EXISTS review_rate_limits_created_idx
  ON private.review_rate_limits (created_at DESC);

-- 7. Private table: append-only persistent moderation audit log
--    review_id intentionally has NO foreign key so audit entries — including
--    deletion events — survive permanently after a review is deleted.
--    actor_user_id intentionally has NO foreign key so history also survives
--    if an administrator account is later removed.
CREATE TABLE IF NOT EXISTS private.moderation_audit_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  review_id uuid NOT NULL,
  action text NOT NULL CHECK (action IN ('approved', 'rejected', 'reopened', 'note_updated', 'deleted')),
  previous_status text NULL CHECK (previous_status IS NULL OR previous_status IN ('pending', 'approved', 'rejected')),
  new_status text NULL CHECK (new_status IS NULL OR new_status IN ('pending', 'approved', 'rejected')),
  department text NOT NULL,
  academic_year text NOT NULL,
  category text NOT NULL,
  rating smallint NOT NULL,
  moderation_note text NULL,
  actor_user_id uuid NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS moderation_audit_log_review_id_idx
  ON private.moderation_audit_log (review_id);

CREATE INDEX IF NOT EXISTS moderation_audit_log_created_at_idx
  ON private.moderation_audit_log (created_at DESC);

-- 8. Defense-in-depth RLS on all private tables (no policies = deny all direct access)
ALTER TABLE private.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.review_rate_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.moderation_audit_log ENABLE ROW LEVEL SECURITY;

-- 9. Admin authorization helper inside unexposed private schema
--    Checks auth.uid() against private.admin_users (never user_metadata).
--    Revoking an admin takes effect immediately (no stale JWT claim window).
CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT CASE
    WHEN (SELECT auth.uid()) IS NULL THEN false
    ELSE EXISTS (
      SELECT 1
      FROM private.admin_users a
      WHERE a.user_id = (SELECT auth.uid())
    )
  END;
$$;

-- 10. Trigger: enforce immutable student content & server-managed moderation fields
CREATE OR REPLACE FUNCTION private.enforce_review_moderation_rules()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.feedback := btrim(NEW.feedback);
    NEW.status := 'pending';
    NEW.moderated_by := NULL;
    NEW.moderated_at := NULL;
    NEW.created_at := now();
    NEW.updated_at := now();
    RETURN NEW;
  END IF;

  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.department IS DISTINCT FROM OLD.department
     OR NEW.academic_year IS DISTINCT FROM OLD.academic_year
     OR NEW.category IS DISTINCT FROM OLD.category
     OR NEW.rating IS DISTINCT FROM OLD.rating
     OR NEW.feedback IS DISTINCT FROM OLD.feedback
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Review content fields are immutable after submission.';
  END IF;

  NEW.updated_at := now();

  IF NEW.status IS DISTINCT FROM OLD.status THEN
    IF NEW.status = 'pending' THEN
      NEW.moderated_at := NULL;
      NEW.moderated_by := NULL;
    ELSE
      NEW.moderated_at := now();
      NEW.moderated_by := (SELECT auth.uid());
    END IF;
  ELSE
    NEW.moderated_at := OLD.moderated_at;
    NEW.moderated_by := OLD.moderated_by;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_reviews_enforce_moderation ON public.reviews;
CREATE TRIGGER trg_reviews_enforce_moderation
  BEFORE INSERT OR UPDATE ON public.reviews
  FOR EACH ROW
  EXECUTE FUNCTION private.enforce_review_moderation_rules();

-- 11. Trigger: append-only audit logger (AFTER UPDATE + BEFORE DELETE)
--     BEFORE DELETE guarantees snapshot survives permanent row removal.
--     Optional deletion reason is read from transaction-local app.delete_reason.
CREATE OR REPLACE FUNCTION private.log_review_moderation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_action text;
  v_delete_reason text;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.status IS DISTINCT FROM OLD.status THEN
      v_action := CASE NEW.status
        WHEN 'approved' THEN 'approved'
        WHEN 'rejected' THEN 'rejected'
        ELSE 'reopened'
      END;
    ELSIF NEW.moderation_note IS DISTINCT FROM OLD.moderation_note THEN
      v_action := 'note_updated';
    ELSE
      RETURN NEW;
    END IF;

    INSERT INTO private.moderation_audit_log (
      review_id,
      action,
      previous_status,
      new_status,
      department,
      academic_year,
      category,
      rating,
      moderation_note,
      actor_user_id
    ) VALUES (
      NEW.id,
      v_action,
      OLD.status,
      NEW.status,
      NEW.department,
      NEW.academic_year,
      NEW.category,
      NEW.rating,
      NEW.moderation_note,
      (SELECT auth.uid())
    );
    RETURN NEW;
  END IF;

  IF TG_OP = 'DELETE' THEN
    v_delete_reason := NULLIF(btrim(current_setting('app.delete_reason', true)), '');

    INSERT INTO private.moderation_audit_log (
      review_id,
      action,
      previous_status,
      new_status,
      department,
      academic_year,
      category,
      rating,
      moderation_note,
      actor_user_id
    ) VALUES (
      OLD.id,
      'deleted',
      OLD.status,
      NULL,
      OLD.department,
      OLD.academic_year,
      OLD.category,
      OLD.rating,
      COALESCE(v_delete_reason, OLD.moderation_note),
      (SELECT auth.uid())
    );
    RETURN OLD;
  END IF;

  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_reviews_audit_update ON public.reviews;
CREATE TRIGGER trg_reviews_audit_update
  AFTER UPDATE ON public.reviews
  FOR EACH ROW
  EXECUTE FUNCTION private.log_review_moderation();

DROP TRIGGER IF EXISTS trg_reviews_audit_delete ON public.reviews;
CREATE TRIGGER trg_reviews_audit_delete
  BEFORE DELETE ON public.reviews
  FOR EACH ROW
  EXECUTE FUNCTION private.log_review_moderation();

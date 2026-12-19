-- ============================================================================
-- MANUAL ROLLBACK REFERENCE ONLY — NOT A MIGRATION
-- Stored outside supabase/migrations/ so it is NEVER executed automatically.
--
-- WARNING: Permanently drops all reviews, rate-limit history, admin mappings,
--          and moderation audit records.
--          EXPORT public.reviews AND private.moderation_audit_log FIRST!
-- ============================================================================

-- 1. Drop public RPC functions
DROP FUNCTION IF EXISTS public.submit_review_atomic(
  text, text, text, text, text, smallint, text, integer, integer, integer, integer
);
DROP FUNCTION IF EXISTS public.admin_list_moderation_audit_log(integer, integer);
DROP FUNCTION IF EXISTS public.admin_delete_review(uuid, text);
DROP FUNCTION IF EXISTS public.admin_reject_review(uuid, text);
DROP FUNCTION IF EXISTS public.admin_approve_review(uuid, text);
DROP FUNCTION IF EXISTS public.admin_list_reviews(text, integer, integer);
DROP FUNCTION IF EXISTS public.admin_check_access();
DROP FUNCTION IF EXISTS public.get_approved_review_stats();
DROP VIEW IF EXISTS public.approved_review_stats;

-- 2. Drop triggers & public table
DROP TRIGGER IF EXISTS trg_reviews_audit_delete ON public.reviews;
DROP TRIGGER IF EXISTS trg_reviews_audit_update ON public.reviews;
DROP TRIGGER IF EXISTS trg_reviews_enforce_moderation ON public.reviews;
DROP TABLE IF EXISTS public.reviews;

-- 3. Drop private helper functions & tables
DROP FUNCTION IF EXISTS private.log_review_moderation();
DROP FUNCTION IF EXISTS private.enforce_review_moderation_rules();
DROP FUNCTION IF EXISTS private.is_admin();
DROP TABLE IF EXISTS private.moderation_audit_log;
DROP TABLE IF EXISTS private.review_rate_limits;
DROP TABLE IF EXISTS private.admin_users;

-- 4. Drop private schema (only succeeds if empty)
DROP SCHEMA IF EXISTS private;

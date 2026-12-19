import type { Session } from '@supabase/supabase-js';
import {
  getSubmitReviewEndpoint,
  getSupabaseClient,
  getSupabasePublishableKey,
  isSupabaseConfigured,
  supabase,
} from '../lib/supabase';

/**
 * Supabase-Backed Review Service
 * ---------------------------------------------------------------------------
 * - Public reads return ONLY approved anonymous reviews & aggregate stats.
 * - Student submissions go exclusively through the `submit-review` Edge Function
 *   (strictly anonymous, no student login, server-verified Turnstile, atomic
 *   database-backed rate limiting).
 * - Admin operations go exclusively through SECURITY DEFINER RPCs guarded by
 *   private.is_admin() inside PostgreSQL.
 * - Never labels anonymous submissions as "Verified Student".
 * - Never stores secrets or admin credentials in frontend code.
 */

export type ReviewCategory =
  | 'Naandi Foundation'
  | 'Mahindra Pride Classroom'
  | 'PALS'
  | 'Programme Trainers'
  | 'Teaching Methodology'
  | 'Overall Event Experience';

export type ReviewModerationStatus = 'pending' | 'approved' | 'rejected';

export interface PublicReview {
  id: string;
  department: string;
  academicYear: string;
  category: ReviewCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  feedback: string;
  createdAt: string;
}

export interface AdminReview extends PublicReview {
  status: ReviewModerationStatus;
  moderationNote: string | null;
  moderatedBy: string | null;
  moderatedAt: string | null;
  updatedAt: string;
}

export interface ModerationAuditEntry {
  id: number;
  reviewId: string;
  action: 'approved' | 'rejected' | 'reopened' | 'note_updated' | 'deleted';
  previousStatus: ReviewModerationStatus | null;
  newStatus: ReviewModerationStatus | null;
  department: string;
  academicYear: string;
  category: ReviewCategory;
  rating: number;
  moderationNote: string | null;
  actorUserId: string | null;
  createdAt: string;
}

export interface ReviewSubmissionInput {
  department: string;
  academicYear: string;
  category: ReviewCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  feedback: string;
  turnstileToken: string;
  website?: string; // invisible honeypot
}

export interface ReviewSubmissionResult {
  ok: boolean;
  id?: string;
  status?: 'pending';
  message?: string;
  error?: string;
  code?: string;
  retryAfterSeconds?: number;
}

export interface ReviewQueryOptions {
  category?: ReviewCategory | 'All';
  sortBy?: 'newest' | 'highest' | 'lowest';
  limit?: number;
  offset?: number;
}

export interface ReviewStats {
  publishedCount: number;
  averageRating: number | null;
}

export const REVIEW_CATEGORIES: ReviewCategory[] = [
  'Naandi Foundation',
  'Mahindra Pride Classroom',
  'PALS',
  'Programme Trainers',
  'Teaching Methodology',
  'Overall Event Experience',
];

export const MEC_DEPARTMENTS: string[] = [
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
  'M.E. / MBA / MCA / Ph.D.',
];

export const ACADEMIC_YEARS: string[] = [
  'I Year',
  'II Year',
  'III Year',
  'IV Year',
  'PG / Alumni',
];

export const MIN_FEEDBACK_LENGTH = 15;
export const MAX_FEEDBACK_LENGTH = 2000;
export const MAX_MODERATION_NOTE_LENGTH = 500;

interface RawPublicReviewRow {
  id: string;
  department: string;
  academic_year: string;
  category: ReviewCategory;
  rating: number;
  feedback: string;
  created_at: string;
}

interface RawAdminReviewRow extends RawPublicReviewRow {
  status: ReviewModerationStatus;
  moderation_note: string | null;
  moderated_by: string | null;
  moderated_at: string | null;
  updated_at: string;
}

interface RawAuditRow {
  id: number;
  review_id: string;
  action: ModerationAuditEntry['action'];
  previous_status: ReviewModerationStatus | null;
  new_status: ReviewModerationStatus | null;
  department: string;
  academic_year: string;
  category: ReviewCategory;
  rating: number;
  moderation_note: string | null;
  actor_user_id: string | null;
  created_at: string;
}

function mapPublicRow(row: RawPublicReviewRow): PublicReview {
  return {
    id: row.id,
    department: row.department,
    academicYear: row.academic_year,
    category: row.category,
    rating: row.rating as 1 | 2 | 3 | 4 | 5,
    feedback: row.feedback,
    createdAt: row.created_at,
  };
}

function mapAdminRow(row: RawAdminReviewRow): AdminReview {
  return {
    ...mapPublicRow(row),
    status: row.status,
    moderationNote: row.moderation_note,
    moderatedBy: row.moderated_by,
    moderatedAt: row.moderated_at,
    updatedAt: row.updated_at,
  };
}

function mapAuditRow(row: RawAuditRow): ModerationAuditEntry {
  return {
    id: row.id,
    reviewId: row.review_id,
    action: row.action,
    previousStatus: row.previous_status,
    newStatus: row.new_status,
    department: row.department,
    academicYear: row.academic_year,
    category: row.category,
    rating: row.rating,
    moderationNote: row.moderation_note,
    actorUserId: row.actor_user_id,
    createdAt: row.created_at,
  };
}

export const reviewService = {
  isConfigured(): boolean {
    return isSupabaseConfigured && Boolean(supabase);
  },

  async listPublishedReviews(options: ReviewQueryOptions = {}): Promise<PublicReview[]> {
    if (!supabase) return [];

    const { category = 'All', sortBy = 'newest', limit = 50, offset = 0 } = options;

    // Select ONLY the 7 safe public columns granted to anon/authenticated
    let query = supabase
      .from('reviews')
      .select('id, department, academic_year, category, rating, feedback, created_at')
      .range(offset, offset + limit - 1);

    if (category !== 'All') {
      query = query.eq('category', category);
    }

    if (sortBy === 'highest') {
      query = query.order('rating', { ascending: false }).order('created_at', { ascending: false });
    } else if (sortBy === 'lowest') {
      query = query.order('rating', { ascending: true }).order('created_at', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const { data, error } = await query;
    if (error) {
      throw new Error('Unable to load approved reviews right now. Please try again shortly.');
    }

    return ((data ?? []) as RawPublicReviewRow[]).map(mapPublicRow);
  },

  async getApprovedStats(): Promise<ReviewStats> {
    if (!supabase) {
      return { publishedCount: 0, averageRating: null };
    }

    const { data, error } = await supabase.rpc('get_approved_review_stats');
    if (error) {
      throw new Error('Unable to load review statistics right now.');
    }

    const row = Array.isArray(data) ? data[0] : data;
    return {
      publishedCount: Number(row?.published_count ?? 0),
      averageRating:
        row?.average_rating === null || row?.average_rating === undefined
          ? null
          : Number(row.average_rating),
    };
  },

  async submitAnonymousReview(input: ReviewSubmissionInput): Promise<ReviewSubmissionResult> {
    const endpoint = getSubmitReviewEndpoint();
    const publishableKey = getSupabasePublishableKey();

    if (!endpoint || !publishableKey) {
      return {
        ok: false,
        error: 'Review submission is not configured in this environment yet.',
      };
    }

    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: publishableKey,
        },
        body: JSON.stringify({
          department: input.department,
          academicYear: input.academicYear,
          category: input.category,
          rating: input.rating,
          feedback: input.feedback,
          turnstileToken: input.turnstileToken,
          website: input.website ?? '',
        }),
      });
    } catch {
      return {
        ok: false,
        error:
          'Could not reach the submission service. Please check your internet connection and try again.',
      };
    }

    let body: Record<string, unknown> = {};
    try {
      body = (await response.json()) as Record<string, unknown>;
    } catch {
      // Non-JSON error response (e.g. 404 before Edge Function is deployed)
    }

    const retryHeader = Number(response.headers.get('Retry-After') ?? '0');

    if (!response.ok || body.ok !== true) {
      if (response.status === 404) {
        return {
          ok: false,
          code: 'function_not_deployed',
          error:
            'The feedback submission service is not deployed yet. Please check back once activation is complete.',
        };
      }
      return {
        ok: false,
        code: typeof body.code === 'string' ? body.code : undefined,
        retryAfterSeconds:
          Number.isFinite(retryHeader) && retryHeader > 0 ? retryHeader : undefined,
        error:
          typeof body.error === 'string'
            ? body.error
            : 'Your feedback could not be submitted right now. Please try again later.',
      };
    }

    return {
      ok: true,
      id: typeof body.id === 'string' ? body.id : undefined,
      status: 'pending',
      message:
        typeof body.message === 'string'
          ? body.message
          : 'Thank you. Your anonymous feedback has been submitted for moderation and will appear publicly only after approval.',
    };
  },

  // -------------------------------------------------------------------------
  // Administrator Authentication & Moderation RPCs
  // -------------------------------------------------------------------------

  async getSession(): Promise<Session | null> {
    if (!supabase) return null;
    const { data, error } = await supabase.auth.getSession();
    if (error) return null;
    return data.session ?? null;
  },

  async signInAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const client = getSupabaseClient();
    const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    const isAdmin = await this.checkAdminAccess();
    if (!isAdmin) {
      await client.auth.signOut();
      return {
        ok: false,
        error: 'Forbidden: this account is not authorized as a review administrator.',
      };
    }
    return { ok: true };
  },

  async signOutAdmin(): Promise<void> {
    if (!supabase) return;
    await supabase.auth.signOut();
  },

  async checkAdminAccess(): Promise<boolean> {
    if (!supabase) return false;
    const { data, error } = await supabase.rpc('admin_check_access');
    if (error) return false;
    return data === true;
  },

  async adminListReviews(
    status: ReviewModerationStatus | 'all' = 'pending',
    limit = 50,
    offset = 0
  ): Promise<AdminReview[]> {
    const client = getSupabaseClient();
    const { data, error } = await client.rpc('admin_list_reviews', {
      p_status: status === 'all' ? null : status,
      p_limit: limit,
      p_offset: offset,
    });
    if (error) {
      throw new Error(
        error.code === '42501'
          ? 'Forbidden: administrator access required.'
          : 'Unable to load reviews for moderation.'
      );
    }
    return ((data ?? []) as RawAdminReviewRow[]).map(mapAdminRow);
  },

  async adminApproveReview(reviewId: string, moderationNote?: string): Promise<void> {
    const client = getSupabaseClient();
    const { error } = await client.rpc('admin_approve_review', {
      p_review_id: reviewId,
      p_moderation_note: moderationNote?.trim() || null,
    });
    if (error) {
      throw new Error(
        error.code === '42501'
          ? 'Forbidden: administrator access required.'
          : error.code === 'P0002'
          ? 'Review not found.'
          : 'Could not approve this review.'
      );
    }
  },

  async adminRejectReview(reviewId: string, moderationNote?: string): Promise<void> {
    const client = getSupabaseClient();
    const { error } = await client.rpc('admin_reject_review', {
      p_review_id: reviewId,
      p_moderation_note: moderationNote?.trim() || null,
    });
    if (error) {
      throw new Error(
        error.code === '42501'
          ? 'Forbidden: administrator access required.'
          : error.code === 'P0002'
          ? 'Review not found.'
          : 'Could not reject this review.'
      );
    }
  },

  async adminDeleteReview(reviewId: string, moderationNote?: string): Promise<void> {
    const client = getSupabaseClient();
    const { error } = await client.rpc('admin_delete_review', {
      p_review_id: reviewId,
      p_moderation_note: moderationNote?.trim() || null,
    });
    if (error) {
      throw new Error(
        error.code === '42501'
          ? 'Forbidden: administrator access required.'
          : error.code === 'P0002'
          ? 'Review not found.'
          : 'Could not delete this review.'
      );
    }
  },

  async adminListAuditLog(limit = 100, offset = 0): Promise<ModerationAuditEntry[]> {
    const client = getSupabaseClient();
    const { data, error } = await client.rpc('admin_list_moderation_audit_log', {
      p_limit: limit,
      p_offset: offset,
    });
    if (error) {
      throw new Error(
        error.code === '42501'
          ? 'Forbidden: administrator access required.'
          : 'Unable to load moderation audit history.'
      );
    }
    return ((data ?? []) as RawAuditRow[]).map(mapAuditRow);
  },
};

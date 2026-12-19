/**
 * Backend-ready Review Service Abstraction
 * ---------------------------------------------------------------------------
 * Currently runs in STATIC mode with zero fake published reviews and NO
 * backend database connection.
 *
 * Designed so a future backend (PostgreSQL, Supabase, Neon, or a REST API)
 * can be plugged in by replacing the adapter implementation without
 * rebuilding the UI components.
 *
 * IMPORTANT: Never store admin credentials or database secrets in frontend code.
 */

export type ReviewCategory =
  | 'Naandi Foundation'
  | 'Mahindra Pride Classroom'
  | 'PALS'
  | 'Programme Trainers'
  | 'Teaching Methodology'
  | 'Overall Event Experience';

export type ReviewVerificationStatus =
  | 'verified_student'
  | 'pending_moderation'
  | 'local_draft_only';

export interface StudentReview {
  id: string;
  displayName: string; // "Anonymous Student" when isAnonymous is true
  isAnonymous: boolean;
  department: string;
  academicYear: string;
  category: ReviewCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  feedback: string;
  createdAt: string;
  verificationStatus: ReviewVerificationStatus;
}

export interface ReviewSubmissionInput {
  name?: string;
  isAnonymous: boolean;
  department: string;
  academicYear: string;
  category: ReviewCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  feedback: string;
  consentGiven: boolean;
}

export interface ReviewQueryOptions {
  category?: ReviewCategory | 'All';
  sortBy?: 'newest' | 'highest' | 'lowest';
}

export interface ReviewStats {
  publishedCount: number;
  averageRating: number | null;
}

export interface ReviewServiceAdapter {
  mode: 'static-local-preview' | 'remote-api';
  listPublishedReviews(options?: ReviewQueryOptions): Promise<StudentReview[]>;
  getStats(): Promise<ReviewStats>;
  listLocalDrafts(): StudentReview[];
  saveLocalDraft(input: ReviewSubmissionInput): StudentReview;
  deleteLocalDraft(id: string): void;
  clearLocalDrafts(): void;
}

const LOCAL_DRAFT_STORAGE_KEY = 'mec_portal_local_review_drafts_v1';

function readDraftsFromStorage(): StudentReview[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_DRAFT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeDraftsToStorage(drafts: StudentReview[]): void {
  try {
    window.localStorage.setItem(LOCAL_DRAFT_STORAGE_KEY, JSON.stringify(drafts));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

/**
 * Default static adapter — strictly returns zero published reviews.
 * Local drafts are explicitly tagged 'local_draft_only' and remain on-device only.
 */
export const reviewService: ReviewServiceAdapter = {
  mode: 'static-local-preview',

  async listPublishedReviews(): Promise<StudentReview[]> {
    // Intentionally empty in static phase. No fabricated reviews.
    return [];
  },

  async getStats(): Promise<ReviewStats> {
    return { publishedCount: 0, averageRating: null };
  },

  listLocalDrafts(): StudentReview[] {
    return readDraftsFromStorage();
  },

  saveLocalDraft(input: ReviewSubmissionInput): StudentReview {
    const drafts = readDraftsFromStorage();
    const displayName = input.isAnonymous
      ? 'Anonymous Student'
      : input.name?.trim() || 'Student';

    const draft: StudentReview = {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      displayName,
      isAnonymous: input.isAnonymous,
      department: input.department.trim(),
      academicYear: input.academicYear.trim(),
      category: input.category,
      rating: input.rating,
      feedback: input.feedback.trim(),
      createdAt: new Date().toISOString(),
      verificationStatus: 'local_draft_only',
    };

    writeDraftsToStorage([draft, ...drafts]);
    return draft;
  },

  deleteLocalDraft(id: string): void {
    const next = readDraftsFromStorage().filter((d) => d.id !== id);
    writeDraftsToStorage(next);
  },

  clearLocalDrafts(): void {
    try {
      window.localStorage.removeItem(LOCAL_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  },
};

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

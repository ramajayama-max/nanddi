import { createClient } from 'npm:@supabase/supabase-js@2.120.1';

/**
 * Edge Function: submit-review (Security-Hardened)
 * ---------------------------------------------------------------------------
 * Public anonymous student feedback submission endpoint (verify_jwt = false).
 * Students never register, log in, or provide personal identifiers.
 *
 * IMPORTANT: CORS is a browser enforcement control — it is NOT authentication.
 * Real abuse protection is enforced server-side via:
 *   1. Cloudflare Turnstile token verification (hostname + action + timeout)
 *   2. Streaming request body byte limit (16 KB) & exact JSON key allowlist
 *   3. Exact field allowlist validation matching PostgreSQL CHECK constraints
 *   4. Trusted edge IP extraction (never trusting spoofable leftmost XFF)
 *   5. Atomic advisory-locked DB rate limiting (per-IP + global flood cap)
 *      and duplicate-content detection via service_role-only RPC
 *
 * Required Edge Function secrets (server-side only — NEVER in VITE_*):
 *   - SUPABASE_URL                  (injected by Supabase runtime)
 *   - SUPABASE_SERVICE_ROLE_KEY     (injected by Supabase runtime)
 *   - TURNSTILE_SECRET_KEY          (Cloudflare Turnstile secret key)
 *   - RATE_LIMIT_SALT               (random 32+ char secret for HMAC-SHA256)
 *
 * Optional Edge Function secrets:
 *   - ALLOWED_ORIGINS               (comma-separated; defaults below)
 *   - TURNSTILE_EXPECTED_HOSTNAMES  (comma-separated; defaults below)
 *   - TURNSTILE_EXPECTED_ACTION     (defaults to "submit_review")
 */

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FEEDBACK_LENGTH = 15;
const MAX_FEEDBACK_LENGTH = 2000;
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const TURNSTILE_TIMEOUT_MS = 5000;

const DEFAULT_ALLOWED_ORIGINS = [
  'https://nanddi.onrender.com',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

const DEFAULT_EXPECTED_HOSTNAMES = [
  'nanddi.onrender.com',
  'localhost',
  '127.0.0.1',
];

const DEFAULT_EXPECTED_ACTION = 'submit_review';

const ALLOWED_PAYLOAD_KEYS = new Set<string>([
  'department',
  'academicYear',
  'category',
  'rating',
  'feedback',
  'turnstileToken',
  'website', // optional invisible honeypot field
]);

const ALLOWED_DEPARTMENTS = new Set<string>([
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
]);

const ALLOWED_ACADEMIC_YEARS = new Set<string>([
  'I Year',
  'II Year',
  'III Year',
  'IV Year',
  'PG / Alumni',
]);

const ALLOWED_CATEGORIES = new Set<string>([
  'Naandi Foundation',
  'Mahindra Pride Classroom',
  'PALS',
  'Programme Trainers',
  'Teaching Methodology',
  'Overall Event Experience',
]);

function parseCsvEnv(name: string, fallback: string[]): string[] {
  const raw = Deno.env.get(name)?.trim();
  if (!raw) return fallback;
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function corsHeaders(origin: string | null, allowedOrigins: string[]): Record<string, string> {
  const allowOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type, apikey, x-client-info',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers: Record<string, string>,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, ...extraHeaders },
  });
}

function isValidIpLiteral(value: string): boolean {
  // Practical strict IPv4 or IPv6 syntax check (no spaces/arbitrary strings)
  const ipv4 =
    /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
  const ipv6 = /^[0-9a-fA-F:]{2,45}$/;
  return ipv4.test(value) || (value.includes(':') && ipv6.test(value));
}

/**
 * Trusted edge IP extraction:
 * - On Cloudflare-fronted Supabase Edge Functions, `cf-connecting-ip` is set
 *   by Cloudflare at the network edge (overwriting client-supplied headers).
 * - We intentionally DO NOT trust leftmost `x-forwarded-for` (client-spoofable).
 * - If `cf-connecting-ip` is missing or invalid, we fail closed into a single
 *   shared bucket key (`edge-unverified-ip`) so spoofed headers cannot create
 *   unlimited rate-limit buckets.
 */
function extractTrustedClientIp(req: Request): { ip: string | null; bucketKey: string } {
  const cfIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfIp && isValidIpLiteral(cfIp)) {
    return { ip: cfIp, bucketKey: cfIp };
  }
  return { ip: null, bucketKey: 'edge-unverified-ip' };
}

/**
 * Streaming body reader enforcing MAX_BODY_BYTES regardless of Content-Length.
 */
async function readBoundedText(
  req: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; status: 400 | 413; error: string }> {
  if (!req.body) {
    return { ok: false, status: 400, error: 'Request body is required.' };
  }
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return { ok: false, status: 413, error: 'Request payload is too large.' };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400, error: 'Unable to read request body.' };
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder('utf-8', { fatal: false }).decode(merged) };
}

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hmacSha256Hex(value: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(value));
  return toHex(sig);
}

async function sha256Hex(value: string): Promise<string> {
  const enc = new TextEncoder();
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(value));
  return toHex(digest);
}

interface TurnstileVerifyResponse {
  success: boolean;
  hostname?: string;
  action?: string;
  'error-codes'?: string[];
}

async function verifyTurnstileToken(
  token: string,
  secret: string,
  trustedIp: string | null,
  expectedHostnames: string[],
  expectedAction: string
): Promise<{ ok: boolean; error?: string }> {
  const form = new URLSearchParams();
  form.set('secret', secret);
  form.set('response', token);
  // Only forward remoteip when verified from Cloudflare's edge header
  if (trustedIp) {
    form.set('remoteip', trustedIp);
  }

  let result: TurnstileVerifyResponse;
  try {
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
    });
    if (!resp.ok) {
      return { ok: false, error: 'CAPTCHA verification service is unavailable.' };
    }
    result = (await resp.json()) as TurnstileVerifyResponse;
  } catch {
    return { ok: false, error: 'CAPTCHA verification timed out or failed.' };
  }

  if (!result.success) {
    return { ok: false, error: 'CAPTCHA verification failed. Please try again.' };
  }

  // Strictly validate hostname (fail closed if missing or unexpected)
  const actualHostname = typeof result.hostname === 'string' ? result.hostname.toLowerCase() : '';
  if (!actualHostname || !expectedHostnames.includes(actualHostname)) {
    return { ok: false, error: 'CAPTCHA verification failed hostname check.' };
  }

  // Strictly validate action (fail closed if missing or unexpected)
  const actualAction = typeof result.action === 'string' ? result.action : '';
  if (expectedAction && actualAction !== expectedAction) {
    return { ok: false, error: 'CAPTCHA verification failed action check.' };
  }

  return { ok: true };
}

function containsUnsafeControlChars(value: string): boolean {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
}

Deno.serve(async (req: Request) => {
  const allowedOrigins = parseCsvEnv('ALLOWED_ORIGINS', DEFAULT_ALLOWED_ORIGINS);
  const origin = req.headers.get('origin');
  const headers = corsHeaders(origin, allowedOrigins);

  // CORS preflight
  if (req.method === 'OPTIONS') {
    if (!origin || !allowedOrigins.includes(origin)) {
      return new Response(null, { status: 403 });
    }
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405, headers);
  }

  // Browser origin check (UX / CSRF hygiene — NOT relied upon as authentication)
  if (origin && !allowedOrigins.includes(origin)) {
    return jsonResponse({ ok: false, error: 'Origin not allowed.' }, 403, headers);
  }

  const contentType = req.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return jsonResponse(
      { ok: false, error: 'Content-Type must be application/json.' },
      415,
      headers
    );
  }

  // Fail closed if required server-side secrets are absent or weak
  const supabaseUrl = Deno.env.get('SUPABASE_URL')?.trim();
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')?.trim();
  const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY')?.trim();
  const rateLimitSalt = Deno.env.get('RATE_LIMIT_SALT')?.trim();
  const expectedHostnames = parseCsvEnv(
    'TURNSTILE_EXPECTED_HOSTNAMES',
    DEFAULT_EXPECTED_HOSTNAMES
  ).map((h) => h.toLowerCase());
  const expectedAction =
    Deno.env.get('TURNSTILE_EXPECTED_ACTION')?.trim() || DEFAULT_EXPECTED_ACTION;

  if (!supabaseUrl || !serviceRoleKey || !turnstileSecret || !rateLimitSalt || rateLimitSalt.length < 32) {
    console.error('submit-review misconfigured');
    return jsonResponse(
      { ok: false, error: 'Submission service is temporarily unavailable.' },
      500,
      headers
    );
  }

  // Quick reject for honest oversized Content-Length, then enforce streaming cap
  const declaredLen = Number(req.headers.get('content-length') ?? '0');
  if (Number.isFinite(declaredLen) && declaredLen > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413, headers);
  }

  const bodyResult = await readBoundedText(req, MAX_BODY_BYTES);
  if (!bodyResult.ok) {
    return jsonResponse({ ok: false, error: bodyResult.error }, bodyResult.status, headers);
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = JSON.parse(bodyResult.text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400, headers);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400, headers);
  }

  // Reject any unexpected keys (blocks smuggling status, id, moderated_by, etc.)
  for (const key of Object.keys(payload)) {
    if (!ALLOWED_PAYLOAD_KEYS.has(key)) {
      return jsonResponse({ ok: false, error: 'Unexpected field in request payload.' }, 400, headers);
    }
  }

  // Silent honeypot drop
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: true,
        status: 'pending',
        message: 'Thank you. Your anonymous feedback has been received for moderation.',
      },
      202,
      headers
    );
  }

  // Strict field allowlist & bounds checks
  const turnstileToken =
    typeof payload.turnstileToken === 'string' ? payload.turnstileToken.trim() : '';
  const department = typeof payload.department === 'string' ? payload.department.trim() : '';
  const academicYear = typeof payload.academicYear === 'string' ? payload.academicYear.trim() : '';
  const category = typeof payload.category === 'string' ? payload.category.trim() : '';
  const rating = payload.rating;
  const feedback = typeof payload.feedback === 'string' ? payload.feedback.trim() : '';

  if (!turnstileToken || turnstileToken.length > MAX_TURNSTILE_TOKEN_LENGTH) {
    return jsonResponse(
      { ok: false, error: 'Please complete the CAPTCHA verification.' },
      400,
      headers
    );
  }
  if (!ALLOWED_DEPARTMENTS.has(department)) {
    return jsonResponse({ ok: false, error: 'Please select a valid department.' }, 400, headers);
  }
  if (!ALLOWED_ACADEMIC_YEARS.has(academicYear)) {
    return jsonResponse({ ok: false, error: 'Please select a valid academic year.' }, 400, headers);
  }
  if (!ALLOWED_CATEGORIES.has(category)) {
    return jsonResponse({ ok: false, error: 'Please select a valid review category.' }, 400, headers);
  }
  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return jsonResponse(
      { ok: false, error: 'Rating must be a whole number between 1 and 5.' },
      400,
      headers
    );
  }
  if (feedback.length < MIN_FEEDBACK_LENGTH || feedback.length > MAX_FEEDBACK_LENGTH) {
    return jsonResponse(
      {
        ok: false,
        error: `Feedback must be between ${MIN_FEEDBACK_LENGTH} and ${MAX_FEEDBACK_LENGTH} characters.`,
      },
      400,
      headers
    );
  }
  if (containsUnsafeControlChars(feedback)) {
    return jsonResponse(
      { ok: false, error: 'Feedback contains unsupported control characters.' },
      400,
      headers
    );
  }

  // Server-side Cloudflare Turnstile verification (with trusted IP if available)
  const { ip: trustedIp, bucketKey } = extractTrustedClientIp(req);
  const captcha = await verifyTurnstileToken(
    turnstileToken,
    turnstileSecret,
    trustedIp,
    expectedHostnames,
    expectedAction
  );
  if (!captcha.ok) {
    return jsonResponse(
      { ok: false, error: captcha.error ?? 'CAPTCHA verification failed.' },
      403,
      headers
    );
  }

  // Non-reversible hashes only (no raw IP or PII stored or logged)
  const normalizedContent = `${category}\n${feedback.replace(/\s+/g, ' ').toLowerCase()}`;
  const [ipHash, contentHash] = await Promise.all([
    hmacSha256Hex(bucketKey, rateLimitSalt),
    sha256Hex(normalizedContent),
  ]);

  // Single atomic DB transaction via service_role-only RPC
  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabaseAdmin.rpc('submit_review_atomic', {
    p_ip_hash: ipHash,
    p_content_hash: contentHash,
    p_department: department,
    p_academic_year: academicYear,
    p_category: category,
    p_rating: rating,
    p_feedback: feedback,
    p_hourly_limit: 3,
    p_daily_limit: 10,
    p_duplicate_window_hours: 24,
    p_global_hourly_limit: 100,
  });

  if (error || !data || typeof data !== 'object') {
    console.error('submit_review_atomic failed');
    return jsonResponse(
      { ok: false, error: 'Could not save your feedback right now. Please try again later.' },
      500,
      headers
    );
  }

  const result = data as {
    ok: boolean;
    code?: string;
    retry_after_seconds?: number;
    id?: string;
  };

  if (!result.ok) {
    const retryAfter = String(Math.max(1, result.retry_after_seconds ?? 60));
    if (result.code === 'duplicate_submission') {
      return jsonResponse(
        {
          ok: false,
          code: 'duplicate_submission',
          error: 'Identical feedback was already submitted recently. Please wait before resubmitting.',
        },
        409,
        headers
      );
    }
    if (
      result.code === 'rate_limited_hourly' ||
      result.code === 'rate_limited_daily' ||
      result.code === 'rate_limited_global'
    ) {
      return jsonResponse(
        {
          ok: false,
          code: result.code,
          error: 'Too many submissions received recently. Please try again later.',
        },
        429,
        headers,
        { 'Retry-After': retryAfter }
      );
    }
    return jsonResponse({ ok: false, error: 'Submission could not be accepted.' }, 400, headers);
  }

  return jsonResponse(
    {
      ok: true,
      id: result.id,
      status: 'pending',
      message:
        'Thank you. Your anonymous feedback has been submitted for moderation and will appear publicly only after approval.',
    },
    201,
    headers
  );
});

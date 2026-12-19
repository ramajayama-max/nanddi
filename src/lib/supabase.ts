import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase Client (Reviews feature ONLY)
 * ---------------------------------------------------------------------------
 * Uses the public Project URL and Publishable Key from Vite environment vars.
 * Never place service_role / secret keys or database passwords in frontend code.
 *
 * Fails gracefully when environment variables are absent so the existing static
 * portal continues to build and render without errors.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '');
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim();

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const isSupabaseConfigured =
  isValidHttpUrl(supabaseUrl) && Boolean(supabasePublishableKey);

export const isTurnstileConfigured = Boolean(turnstileSiteKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabasePublishableKey as string)
  : null;

export function getSupabaseClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your environment.'
    );
  }
  return supabase;
}

export function getSubmitReviewEndpoint(): string | null {
  if (!isValidHttpUrl(supabaseUrl)) return null;
  return `${supabaseUrl}/functions/v1/submit-review`;
}

export function getSupabasePublishableKey(): string | null {
  return supabasePublishableKey || null;
}

export function getTurnstileSiteKey(): string | null {
  return turnstileSiteKey || null;
}

export function getSupabaseConfigStatus() {
  return {
    hasUrl: isValidHttpUrl(supabaseUrl),
    hasPublishableKey: Boolean(supabasePublishableKey),
    hasTurnstileSiteKey: isTurnstileConfigured,
    configured: isSupabaseConfigured,
  };
}

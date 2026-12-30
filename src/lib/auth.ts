/**
 * Shared auth constants. Kept framework-free so both Edge middleware and
 * Node route handlers can import them.
 *
 * For this portfolio demo the admin is gated by a single shared passcode and
 * a fixed opaque session cookie. Production should replace this with a real
 * identity provider (Auth.js, Clerk, Supabase Auth…) or at minimum a hashed
 * password + signed, rotating sessions.
 */
export const ADMIN_COOKIE = "northline_admin";
export const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE ?? "northline2026";
export const ADMIN_SESSION_VALUE =
  process.env.ADMIN_SESSION_SECRET ?? "nl_admin_session_7f3c9a1e5b2d4f60a8c1";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

export function isAdminCookie(value: string | undefined | null): boolean {
  return value === ADMIN_SESSION_VALUE;
}

/** Only allow redirects back into the admin area (never open redirects). */
export function safeAdminRedirect(value: string | null | undefined): string {
  if (
    value &&
    value.startsWith("/admin") &&
    !value.startsWith("//") &&
    !value.startsWith("/admin/login")
  ) {
    return value;
  }
  return "/admin/enquiries";
}

/** Account routes supplied by the MyLoyalink team. */
export const SIGNUP_BASE = 'https://app.myloyalink.com';
export const LOGIN_URL = `${SIGNUP_BASE}/sign-in?redirectUrl=/`;

export function signupHref(planId?: string): string {
  return planId ? `${SIGNUP_BASE}/sign-up?plan=${encodeURIComponent(planId)}` : `${SIGNUP_BASE}/sign-up`;
}

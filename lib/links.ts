/** App subdomain (login + signup). Confirm the register path with the team. */
export const SIGNUP_BASE = 'https://app.myloyalink.com';
export const LOGIN_URL = SIGNUP_BASE;

export function signupHref(planId?: string): string {
  return planId ? `${SIGNUP_BASE}/register?plan=${planId}` : `${SIGNUP_BASE}/register`;
}

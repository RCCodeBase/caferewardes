export const ACCESS_TOKEN_KEY = "accessToken";
export const SCREENSHOTS_VERIFIED_KEY = "screenshotsVerified";

export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setAccessToken(token: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function isScreenshotsVerified(): boolean {
  return localStorage.getItem(SCREENSHOTS_VERIFIED_KEY) === "true";
}

export function setScreenshotsVerified(verified: boolean): void {
  if (verified) localStorage.setItem(SCREENSHOTS_VERIFIED_KEY, "true");
  else localStorage.removeItem(SCREENSHOTS_VERIFIED_KEY);
}

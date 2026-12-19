export const OFFICIAL_DESKTOP_APP_ID = "com.t3tools.t3code";
export const VIBE_DESKTOP_APP_ID = "com.pratham.t3code.vibe";
export const VIBE_DESKTOP_PRODUCT_NAME = "T3 Code Vibe";

const VIBE_DESKTOP_VERSION = /-nightly\.\d{8}\.\d+[a-z]$/;

export function isVibeDesktopVersion(version: string): boolean {
  return VIBE_DESKTOP_VERSION.test(version);
}

export function resolveDesktopAppId(version: string): string {
  return isVibeDesktopVersion(version) ? VIBE_DESKTOP_APP_ID : OFFICIAL_DESKTOP_APP_ID;
}

export function resolveVibeDesktopProductName(version: string): string | undefined {
  return isVibeDesktopVersion(version) ? VIBE_DESKTOP_PRODUCT_NAME : undefined;
}

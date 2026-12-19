import { describe, expect, it } from "vite-plus/test";
import {
  OFFICIAL_DESKTOP_APP_ID,
  VIBE_DESKTOP_APP_ID,
  VIBE_DESKTOP_PRODUCT_NAME,
  isVibeDesktopVersion,
  resolveDesktopAppId,
  resolveVibeDesktopProductName,
} from "./desktopVariant.ts";

describe("desktopVariant", () => {
  it("recognizes exactly Vibe-tagged versions", () => {
    expect(isVibeDesktopVersion("0.1.17-nightly.20261219.6451a")).toBe(true);
    expect(isVibeDesktopVersion("0.1.17-nightly.20261219.6451")).toBe(false);
    expect(isVibeDesktopVersion("0.1.17-nightly.2026121.6451a")).toBe(false);
    expect(isVibeDesktopVersion("0.1.17-vibe.20261219.1")).toBe(false);
    expect(isVibeDesktopVersion("0.1.17-preview.20261219.1")).toBe(false);
    expect(isVibeDesktopVersion("0.1.17")).toBe(false);
  });

  it("keeps the official identity for ordinary builds", () => {
    expect(resolveDesktopAppId("0.1.17")).toBe(OFFICIAL_DESKTOP_APP_ID);
    expect(resolveDesktopAppId("0.1.17-nightly.20261219.6451")).toBe(OFFICIAL_DESKTOP_APP_ID);
    expect(resolveVibeDesktopProductName("0.1.17")).toBeUndefined();
  });

  it("gives Vibe builds their own product identity", () => {
    const version = "0.1.17-nightly.20261219.6451a";
    expect(resolveDesktopAppId(version)).toBe(VIBE_DESKTOP_APP_ID);
    expect(resolveVibeDesktopProductName(version)).toBe(VIBE_DESKTOP_PRODUCT_NAME);
  });
});

import * as Schema from "effect/Schema";
import { describe, expect, it } from "vite-plus/test";
import { DesktopAppBrandingSchema } from "./ipc.ts";

const decodeDesktopAppBranding = Schema.decodeSync(DesktopAppBrandingSchema);

describe("DesktopAppBranding", () => {
  it("accepts the Vibe stage label", () => {
    const branding = decodeDesktopAppBranding({
      baseName: "T3 Code",
      stageLabel: "Vibe",
      displayName: "T3 Code Vibe",
    });
    expect(branding.stageLabel).toBe("Vibe");
  });
});

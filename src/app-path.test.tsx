import { describe, expect, it } from "vite-plus/test";

import indexHtml from "../index.html?raw";
import manifestText from "../public/manifest.webmanifest?raw";
import { basePath, routerBasepath } from "./app-path";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

describe("the app's path and Home Screen install", () => {
  it("is the same in the manifest and the router", () => {
    const manifest: unknown = JSON.parse(manifestText);
    if (!isRecord(manifest)) throw new Error("The manifest isn't an object.");
    expect(manifest["id"]).toBe(basePath);
    expect(manifest["scope"]).toBe(basePath);
    expect(manifest["start_url"]).toBe(basePath);
    expect(manifest["display"]).toBe("standalone");
    expect(manifest["short_name"]).toBe("Turnwise");
    expect(routerBasepath).toBe("/");
  });

  it("asks iOS for a full-screen layout and links the manifest", () => {
    expect(indexHtml).toContain("viewport-fit=cover");
    expect(indexHtml).toContain('name="apple-mobile-web-app-title" content="Turnwise"');
    expect(indexHtml).toContain('href="%BASE_URL%manifest.webmanifest"');
    expect(indexHtml).toContain('href="%BASE_URL%apple-touch-icon.png"');
  });
});

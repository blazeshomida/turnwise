import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";

import { homeRedirect, router } from "@/router";
import { lastUsedTimerRedirect } from "@/routes/solve";

import { defaultPreferences, destinationForPath, tabDestinations } from "./destinations";

async function render(path: string) {
  const instance = createRouter({
    routeTree: router.routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await instance.load();
  const html = renderToStaticMarkup(<RouterProvider router={instance} />);
  return { html };
}

const selectedSlots = (html: string) =>
  html.match(/data-mobile-slot="[^"]+" data-selected="true"/g) ?? [];

describe("the tab bar", () => {
  it("shows Solve, Train, Library and Tools as tabs, with Search apart and no More", async () => {
    expect(tabDestinations(defaultPreferences).map(({ id }) => id)).toEqual([
      "solve",
      "train",
      "library",
      "tools",
    ]);
    const { html } = await render("/library");
    expect(html).toContain('data-mobile-slot="search"');
    expect(html).not.toContain('data-mobile-slot="more"');
    expect(html).toMatch(/data-mobile-slot="library"[^>]*>.*?Library<\/a>/);
  });

  it("picks the area from the path's first segment", () => {
    expect(destinationForPath("/library/cases/pll-t")?.id).toBe("library");
    expect(destinationForPath("/")).toBeUndefined();
  });
});

describe("Solve", () => {
  it("sends / to Solve and /solve to the last-used session's timer", () => {
    expect(homeRedirect().options).toMatchObject({ to: "/solve" });
    expect(lastUsedTimerRedirect().options).toMatchObject({
      to: "/solve/$sessionId",
      params: { sessionId: "3x3-main" },
    });
  });

  it("lays out the timer: session button, Insights, History, Widgets and Settings", async () => {
    const { html } = await render("/solve/3x3-main");
    expect(html).toContain('aria-label="Session: 3x3 · Main"');
    expect(html).toContain('aria-label="Insights"');
    expect(html).toContain('aria-label="History"');
    expect(html).toContain('aria-label="Scramble"');
    expect(html).toContain('aria-label="Start timer"');
    expect(html).toContain('aria-label="Widgets"');
    expect(html).toContain('aria-label="Settings"');
    expect(selectedSlots(html)).toEqual(['data-mobile-slot="solve" data-selected="true"']);
  });

  it("opens Widgets as a sheet from the toolbar, closed at first", async () => {
    const { html } = await render("/solve/3x3-main");
    expect(html).toMatch(/<button(?=[^>]*aria-label="Widgets")(?=[^>]*aria-haspopup="dialog")/);
    expect(html).not.toContain("ao100");
  });

  it("puts a search field at the top of History", async () => {
    const { html } = await render("/solve/3x3-main/history");
    expect(html).toContain('type="search"');
    expect(html).toContain("Search solves");
  });

  it.each(["/train", "/library", "/tools"])(
    "puts Settings at the top right of %s",
    async (path) => {
      const { html } = await render(path);
      expect(html).toContain('aria-label="Settings"');
    },
  );

  it.each(["/solve/3x3-main/history", "/solve/3x3-main/stats"])(
    "shows %s as a pushed page without the Widgets button",
    async (path) => {
      const { html } = await render(path);
      expect(html).toContain('aria-label="Back to Timer"');
      expect(html).not.toContain('aria-label="Widgets"');
    },
  );
});

const placeholders = [
  ["/train", "Train", "train"],
  ["/train/practice/new?set=oll", "Practice setup", "train"],
  ["/train/session/sample/summary", "Results", "train"],
  ["/train/trainers", "Trainers", "train"],
  ["/train/trainers/pll-recognition", "Trainer", "train"],
  ["/train/history", "Training history", "train"],
  ["/library", "Library", "library"],
  ["/library/puzzles/3x3", "3x3", "library"],
  ["/search", "Search", "search"],
  ["/library/sets/oll", "OLL", "library"],
  ["/library/cases/pll-t?set=pll", "Case", "library"],
  ["/library/repertoires", "Library", "library"],
  ["/library/repertoires/new", "New repertoire", "library"],
  ["/library/repertoires/cfop", "Repertoire", "library"],
  ["/library/my-algorithms", "My algorithms", "library"],
  ["/tools", "Tools", "tools"],
  ["/tools/timer", "Plain timer", "tools"],
  ["/tools/scrambles", "Scramble batch", "tools"],
  ["/tools/reconstruct", "Reconstruction", "tools"],
  ["/tools/visualize", "Visualizer", "tools"],
] as const;

describe("every planned route", () => {
  it.each(placeholders)("renders %s as %s with its area selected", async (path, title, slot) => {
    const { html } = await render(path);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${title}</h1>`));
    expect(selectedSlots(html)).toEqual([`data-mobile-slot="${slot}" data-selected="true"`]);
  });

  it.each([
    ["/settings", "Settings"],
    ["/settings/tabs", "Customize tabs"],
  ])("renders %s as a pushed page with no tab selected", async (path, title) => {
    const { html } = await render(path);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${title}</h1>`));
    expect(html).toContain('aria-label="Back to');
    expect(selectedSlots(html)).toEqual([]);
  });

  it("carries the set into Practice setup", async () => {
    const { html } = await render("/train/practice/new?set=oll");
    expect(html).toContain("Carried in: set oll.");
  });

  it("hides the tab bar during a practice run", async () => {
    const { html } = await render("/train/session/sample");
    expect(html).toMatch(/<h1[^>]*>Practice run<\/h1>/);
    expect(html).not.toContain('aria-label="Mobile destinations"');
  });
});

describe("detail pages", () => {
  it("opens a solve as a page, not over the timer", async () => {
    const { html } = await render("/solve/3x3-main/solves/1");
    expect(html).toMatch(/<h1[^>]*>Solve<\/h1>/);
    expect(html).toContain('aria-label="Back to History"');
    expect(html).not.toContain('aria-label="Start timer"');
    expect(selectedSlots(html)).toEqual(['data-mobile-slot="solve" data-selected="true"']);
  });
});

describe("sheets that are routes", () => {
  it.each(["/solve/sessions", "/solve/3x3-main/settings"])(
    "keeps the timer under %s",
    async (path) => {
      const { html } = await render(path);
      expect(html).toContain('aria-label="Start timer"');
      expect(selectedSlots(html)).toEqual(['data-mobile-slot="solve" data-selected="true"']);
    },
  );
});

import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";

import { barDestinations } from "@/components/navigation/destination";
import { homeRedirect, router } from "@/router";
import { lastUsedTimerRedirect } from "@/routes/solve";

import { defaultPreferences, destinationForPath, menuDestinations } from "./destinations";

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
  it("shows Solve, Train and Library, with Tools and Settings in More", () => {
    const ordered = menuDestinations(defaultPreferences);
    expect(barDestinations(ordered).map(({ id }) => id)).toEqual(["solve", "train", "library"]);
    expect(ordered.slice(3).map(({ id }) => id)).toEqual(["tools", "settings"]);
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

  it("lays out the timer: session button, Insights and History, scramble, Widgets", async () => {
    const { html } = await render("/solve/3x3-main");
    expect(html).toContain('aria-label="Session: 3x3 · Main"');
    expect(html).toContain('aria-label="Insights"');
    expect(html).toContain('aria-label="History"');
    expect(html).toContain('aria-label="Scramble"');
    expect(html).toContain('aria-label="Start timer"');
    expect(html).toContain('aria-label="Widgets"');
    expect(selectedSlots(html)).toEqual(['data-mobile-slot="solve" data-selected="true"']);
  });

  it("keeps the widgets closed until the button opens them", async () => {
    const { html } = await render("/solve/3x3-main");
    expect(html).toMatch(/<button(?=[^>]*aria-label="Widgets")(?=[^>]*aria-haspopup="menu")/);
    expect(html).not.toContain("ao100");
  });

  it.each([
    ["/solve/3x3-main", "Widgets"],
    ["/library", "Search"],
    ["/library/sets/oll", "Search"],
    ["/solve/3x3-main/history", "Search"],
  ])("gives %s the round %s action", async (path, label) => {
    const { html } = await render(path);
    expect(html).toContain(`aria-label="${label}"`);
    const other = label === "Widgets" ? "Search" : "Widgets";
    expect(html).not.toContain(`aria-label="${other}"`);
  });

  it.each([
    ["/library/search", "Back to Library"],
    ["/solve/3x3-main/history/search", "Back to History"],
  ])("shows %s as a pushed search page without a round action", async (path, back) => {
    const { html } = await render(path);
    expect(html).toContain(`aria-label="${back}"`);
    expect(html).not.toContain('aria-label="Search"');
    expect(html).not.toContain('aria-label="Widgets"');
  });

  it("leaves the round action off tabs that have none", async () => {
    const { html } = await render("/train");
    expect(html).not.toContain('aria-label="Widgets"');
    expect(html).not.toContain('aria-label="Search"');
  });

  it.each(["/solve/3x3-main/history", "/solve/3x3-main/stats", "/solve/stats/3x3"])(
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
  ["/library/search", "Search", "library"],
  ["/library/sets/oll", "OLL", "library"],
  ["/library/cases/pll-t?set=pll", "Case", "library"],
  ["/library/repertoires", "Library", "library"],
  ["/library/repertoires/new", "New repertoire", "library"],
  ["/library/repertoires/cfop", "Repertoire", "library"],
  ["/library/my-algorithms", "My algorithms", "library"],
  ["/tools", "Tools", "more"],
  ["/tools/timer", "Plain timer", "more"],
  ["/tools/scrambles", "Scramble batch", "more"],
  ["/tools/reconstruct", "Reconstruction", "more"],
  ["/tools/visualize", "Visualizer", "more"],
  ["/settings", "Settings", "more"],
  ["/settings/tabs", "Customize tabs", "more"],
] as const;

describe("every planned route", () => {
  it.each(placeholders)("renders %s as %s with its area selected", async (path, title, slot) => {
    const { html } = await render(path);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${title}</h1>`));
    expect(selectedSlots(html)).toEqual([`data-mobile-slot="${slot}" data-selected="true"`]);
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

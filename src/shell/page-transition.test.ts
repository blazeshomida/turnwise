import { describe, expect, it } from "vite-plus/test";

import { pageTransitionTypes } from "./page-transition";

const historyIndex = "__TSR_index";

function at(pathname: string, index: number) {
  return { pathname, state: { [historyIndex]: index } };
}

const sheetPaths = new Set(["/solve/sessions", "/solve/3x3-main/settings"]);
const isSheet = (location: { pathname: string }) => sheetPaths.has(location.pathname);

function change(from: string, fromIndex: number, to: string, toIndex: number) {
  return pageTransitionTypes(
    { fromLocation: at(from, fromIndex), toLocation: at(to, toIndex), pathChanged: from !== to },
    isSheet,
  );
}

describe("page transitions", () => {
  it("pushes a page opened within an area", () => {
    expect(change("/library", 1, "/library/sets/oll", 2)).toEqual(["push"]);
  });

  it("pops a page when going back", () => {
    expect(change("/library/sets/oll", 2, "/library", 1)).toEqual(["pop"]);
  });

  it("switches tabs without a transition", () => {
    expect(change("/library", 1, "/train", 2)).toBe(false);
  });

  it("leaves sheet routes to their own slide", () => {
    expect(change("/solve/3x3-main", 1, "/solve/3x3-main/settings", 2)).toBe(false);
  });

  it("doesn't slide a replaced entry, such as a segmented control", () => {
    expect(change("/library", 2, "/library/repertoires", 2)).toBe(false);
  });

  it("switches sessions in place, even across history", () => {
    expect(change("/solve/3x3-main", 1, "/solve/3x3-blind", 2)).toBe(false);
    expect(change("/solve/3x3-blind", 2, "/solve/3x3-main", 1)).toBe(false);
    expect(change("/solve/3x3-main", 1, "/solve/3x3-main/history", 2)).toEqual(["push"]);
  });

  it("skips a change that keeps the path", () => {
    expect(change("/library", 1, "/library", 2)).toBe(false);
  });
});

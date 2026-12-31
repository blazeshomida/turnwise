import { createRoute } from "@tanstack/react-router";

import {
  CatalogScreen,
  MyAlgorithmsScreen,
  PuzzleScreen,
  SetScreen,
} from "@/screens/library/browse";
import {
  CaseScreen,
  NewRepertoireScreen,
  RepertoireScreen,
  RepertoiresScreen,
} from "@/screens/library/pages";

import { rootRoute } from "./root";

function optionalText(value: unknown) {
  return typeof value === "string" && value !== "" ? value : undefined;
}

/** A case stands alone; ?set= or ?repertoire= says where it was opened from. */
function validateCaseSearch(search: Record<string, unknown>) {
  return { set: optionalText(search["set"]), repertoire: optionalText(search["repertoire"]) };
}

const libraryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "library",
  staticData: {
    screenAction: {
      search: {
        description: "Search algorithms and cases",
        purpose:
          "Algorithm and case search, with recent searches and each result's learning status.",
        actions: ["Search by name or notation", "Open a case", "Clear recent searches"],
      },
    },
  },
});

const catalogRoute = createRoute({
  getParentRoute: () => libraryRoute,
  path: "/",
  component: CatalogScreen,
});

const puzzleRoute = createRoute({
  getParentRoute: () => libraryRoute,
  path: "puzzles/$puzzleId",
  component: PuzzleScreen,
});

const setRoute = createRoute({
  getParentRoute: () => libraryRoute,
  path: "sets/$setId",
  component: SetScreen,
});

const caseRoute = createRoute({
  getParentRoute: () => libraryRoute,
  path: "cases/$caseId",
  validateSearch: validateCaseSearch,
  component: CaseScreen,
});

const repertoiresRoute = createRoute({ getParentRoute: () => libraryRoute, path: "repertoires" });

const repertoiresIndexRoute = createRoute({
  getParentRoute: () => repertoiresRoute,
  path: "/",
  component: RepertoiresScreen,
});

const newRepertoireRoute = createRoute({
  getParentRoute: () => repertoiresRoute,
  path: "new",
  component: NewRepertoireScreen,
});

const repertoireRoute = createRoute({
  getParentRoute: () => repertoiresRoute,
  path: "$repertoireId",
  component: RepertoireScreen,
});

const myAlgorithmsRoute = createRoute({
  getParentRoute: () => libraryRoute,
  path: "my-algorithms",
  component: MyAlgorithmsScreen,
});

export const libraryTree = libraryRoute.addChildren([
  catalogRoute,
  puzzleRoute,
  setRoute,
  caseRoute,
  repertoiresRoute.addChildren([repertoiresIndexRoute, newRepertoireRoute, repertoireRoute]),
  myAlgorithmsRoute,
]);

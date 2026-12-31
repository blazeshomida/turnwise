import { createRoute } from "@tanstack/react-router";

import {
  CatalogScreen,
  MyAlgorithmsScreen,
  PuzzleScreen,
  SetScreen,
} from "@/screens/library/browse";
import { validateCaseSearch } from "@/screens/library/case-search";
import {
  CaseScreen,
  NewRepertoireScreen,
  RepertoireScreen,
  RepertoiresScreen,
} from "@/screens/library/pages";

import { rootRoute } from "./root";

const libraryRoute = createRoute({ getParentRoute: () => rootRoute, path: "library" });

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

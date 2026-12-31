import { createRoute } from "@tanstack/react-router";

import {
  PracticeRunScreen,
  PracticeSetupScreen,
  ResultsScreen,
  TrainHomeScreen,
  TrainerScreen,
  TrainersScreen,
  TrainingHistoryScreen,
} from "@/screens/train/pages";
import { validatePracticeSearch } from "@/screens/train/practice-search";

import { rootRoute } from "./root";

const trainRoute = createRoute({ getParentRoute: () => rootRoute, path: "train" });

const trainHomeRoute = createRoute({
  getParentRoute: () => trainRoute,
  path: "/",
  component: TrainHomeScreen,
});

const practiceSetupRoute = createRoute({
  getParentRoute: () => trainRoute,
  path: "practice/new",
  validateSearch: validatePracticeSearch,
  component: PracticeSetupScreen,
});

const runRoute = createRoute({
  getParentRoute: () => trainRoute,
  path: "session/$trainingId",
});

/** A run is full screen: the tab bar steps aside. */
const runIndexRoute = createRoute({
  getParentRoute: () => runRoute,
  path: "/",
  staticData: { fullscreen: true },
  component: PracticeRunScreen,
});

const resultsRoute = createRoute({
  getParentRoute: () => runRoute,
  path: "summary",
  component: ResultsScreen,
});

const trainersRoute = createRoute({ getParentRoute: () => trainRoute, path: "trainers" });

const trainersIndexRoute = createRoute({
  getParentRoute: () => trainersRoute,
  path: "/",
  component: TrainersScreen,
});

const trainerRoute = createRoute({
  getParentRoute: () => trainersRoute,
  path: "$trainerId",
  component: TrainerScreen,
});

const historyRoute = createRoute({
  getParentRoute: () => trainRoute,
  path: "history",
  component: TrainingHistoryScreen,
});

export const trainTree = trainRoute.addChildren([
  trainHomeRoute,
  practiceSetupRoute,
  runRoute.addChildren([runIndexRoute, resultsRoute]),
  trainersRoute.addChildren([trainersIndexRoute, trainerRoute]),
  historyRoute,
]);

# Turnwise

A speedcubing app: a timer with sessions (Solve), case practice and trainers (Train), and an algorithm catalog with your own repertoires (Library), plus Tools and Settings. The first slice is 3x3, as an installable web app.

This is the navigation shell: every screen in the route tree exists, most as placeholders that say what they will hold. Solve has its planned layout (session button, Insights and History capsule, scramble and timer, Widgets button) with a placeholder stopwatch.

The shell started from the Linear-style todo template in [UI Lab](https://github.com/blazeshomida/ui_lab): a floating glass tab bar, customizable tabs and menus that grow out of their buttons. The tab bar has since been redesigned after the iOS 26 tab bar: Solve, Train, Library and Tools as labelled tabs, Search as its own circle at the end, Settings at the top right of each tab's first screen, and on wide screens a top tab bar that can turn into a sidebar.

## Getting started

Use Node 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm run ready` for formatting, linting, type checking, tests and a production build.

## Hosting

The app is a static SPA and runs on any static host. `vercel.json` sets up Vercel: it installs with the lockfile, runs `pnpm build`, publishes `dist`, and sends unknown paths to `index.html` so deep links such as `/library/sets/oll` load on refresh. Pull requests get a preview deployment, and `main` deploys to production.

## Routes

| Area     | Routes                                                                                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Solve    | `/solve` (last-used timer), `/solve/sessions`, `/solve/$sessionId`, `/settings`, `/history`, `/solves/$solveId`, `/stats` under it (Insights are per session only)     |
| Train    | `/train`, `/train/practice/new`, `/train/session/$trainingId` and `/summary`, `/train/trainers` and `/$trainerId`, `/train/history`                                    |
| Library  | `/library`, `/library/puzzles/$puzzleId`, `/library/sets/$setId`, `/library/cases/$caseId`, `/library/repertoires`, `/new`, `/$repertoireId`, `/library/my-algorithms` |
| Tools    | `/tools`, `/tools/timer`, `/tools/scrambles`, `/tools/reconstruct`, `/tools/visualize`                                                                                 |
| Settings | `/settings`, `/settings/tabs`                                                                                                                                          |
| Search   | `/search`                                                                                                                                                              |

Detail views are pages. On Solve, only the sessions picker and session settings open as sheets over the timer (full screen on phones); History, Insights and a solve are pushed pages. Widgets opens from Solve's top right as a half-height sheet. Search is one page for the whole app at `/search`, and History has a search field at the top of its list.

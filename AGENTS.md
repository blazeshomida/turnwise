# Agent instructions

## Project and boundaries

Turnwise is a speedcubing app: a timer (Solve), case practice (Train) and an algorithm catalog with repertoires (Library), plus Tools and Settings. The first slice is 3x3, as an installable web app.

This repository is public. Write code, comments, docs, commits and PR text for an outside reader: describe decisions in plain terms, and keep private notes, personal context and links to private tools out of it.

The app is a client-side React SPA at the repository root, started from the Linear-style todo template in [UI Lab](https://github.com/blazeshomida/ui_lab) (`templates/linear` at `0cc31fc`). It now owns everything it copied; nothing tracks UI Lab.

- `src/components/navigation/` is the template's navigation kit (the floating tab bar with More and its morphing menu, the Customize tabs editor, the wide-screen top bar and sidebar in `ios/`, and sheets). Keep it app-agnostic: no Turnwise routes or data in it.
- `src/shell/` composes the kit for Turnwise: destinations, tab preferences, the app context (appearance, timing) and router-aware links (`createLink`).
- `src/routes/` owns code-based route definitions, one file per area, joined in `src/router.tsx`. Route components are function declarations below the route definitions, so `route.useParams()` stays typed.
- `src/screens/<area>/` owns each area's screens. Screens that aren't built yet use `Placeholder` with their purpose and planned actions, and link to the screens they lead to.
- Detail views (a solve, a case, a repertoire) are pages. A sheet is only for a quick action or picker: the sessions picker and session settings are routes that render over the timer with `RouteSheet` and navigate back once closed, and Widgets is a sheet from Solve's toolbar. Sheets follow the iOS sheet: a round Close leading (Back on a later step), the title centred, Done trailing when there is a task to finish, a grabber, half and full heights on phones, and a centred sheet on tablets. Never open a sheet from a sheet.
- The tab bar only navigates. Screen actions go in each screen's top right (its toolbar), and Settings sits at the top right of each tab's first screen. Search is one tab and page for the whole app.
- Route `staticData` carries shell facts only: `fullscreen` (the tab bar steps aside) and `sheet` (a sheet route, which skips the page slide). Its type is declared in `src/router.tsx`.
- Keep code next to the component that uses it. A plain `.ts` module is for code that several files share, such as `src/shell/destinations.ts` or `src/screens/solve/sessions.ts`.
- Styling is Tailwind in each component. `src/index.css` holds only the theme tokens, the font, two shared utilities (`touch-target-44`, `focus-outline-inset`) and the page push and pop view transitions, whose types come from `src/shell/page-transition.ts`. Menus and popovers share one open and close motion, `popupGrowClass` in `src/components/ui/motion.ts`; use the `components/ui` parts rather than restyling menus.
- `src/app-path.ts` and `public/manifest.webmanifest` must agree; `app-path.test.tsx` checks them.
- `vercel.json` sends unknown paths to `index.html` for deep links. App code stays host-agnostic.
- Keep generated dependencies, build output and coverage out of Git. Do not commit private datasets, credentials or local environment files.

## Shared engineering guidance

Read relevant `skills/<name>/SKILL.md` entrypoints and pertinent references from [Skills at the reviewed revision](https://github.com/blazeshomida/skills/tree/8ee7f5a5dc002128ae4e840c2270dc40761e2729/skills). Native installation is optional. If unavailable, follow local essentials and report material gaps.

| Work                         | Skills                                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| Planning and decisions       | grilling, linear-planning                                                                     |
| Setup and dependencies       | project-setup, dependency-management, ci-cd                                                   |
| JavaScript and TypeScript    | javascript, typescript, code-safety                                                           |
| Design and code organization | software-design, web-ui, accessibility, interaction-design, visual-design, data-visualization |
| Testing and review           | testing, debugging, code-review                                                               |
| Git and integration          | git-commit, git-worktree, pull-request                                                        |

## Commands

Use the declared pnpm version and Node 24.

| Task                 | Command                          |
| -------------------- | -------------------------------- |
| Install              | `pnpm install --frozen-lockfile` |
| Development          | `pnpm dev`                       |
| Format               | `pnpm exec vp fmt`               |
| Check                | `pnpm exec vp check`             |
| Type check           | `pnpm typecheck`                 |
| Tests                | `pnpm test`                      |
| Build                | `pnpm build`                     |
| All readiness checks | `pnpm run ready`                 |

## Working rules

- Inspect the current repository and actual contracts before editing. Preserve user work.
- Prefer simple, correct, cohesive implementations; add dependencies or shared infrastructure only when concrete needs justify them. Keep files and functions small.
- Preserve strict TypeScript. Fix types and narrow untrusted values rather than using unsafe casts, suppressions or weakened checks.
- Use scoped commit and PR titles in the format `tag(scope): gitmoji imperative title`. Use meaningful commits and cohesive PRs. Rebase-merge to keep history linear.
- Verify with appropriate local checks and representative interaction evidence. Report the exact revision, actual checks, limitations and follow-ups. Do not merge, publish, deploy, rewrite published history or delete branches without applicable authorization.

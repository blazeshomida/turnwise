import { createRootRoute } from "@tanstack/react-router";

import { AppShell } from "@/shell/AppShell";

/** The app frame: every screen is a route under it. */
export const rootRoute = createRootRoute({ component: AppShell });

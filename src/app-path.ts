/**
 * Where the app is served, with a trailing slash, as Vite's `base` expects.
 * public/manifest.webmanifest repeats it, and app-path.test.tsx checks that
 * the two agree.
 */
export const basePath = "/";

/** The same path without the trailing slash, as TanStack Router's `basepath` expects. */
export const routerBasepath = basePath.slice(0, -1) || "/";

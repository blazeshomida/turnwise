import "@tanstack/react-router";

// Route-level facts the shell reads from the matched routes.
declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    /** A full-screen run (practice or trainer): the tab bar steps aside. */
    fullscreen?: boolean;
    /** The round button beside the tab bar; on the Solve timer it is the Widgets toggle. */
    screenAction?: "widgets";
  }
}

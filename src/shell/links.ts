import { createLink } from "@tanstack/react-router";

import { BackAnchor, RowAnchor } from "./anchors";

/*
 * Router-aware anchors: createLink keeps the router's typed `to` and `params`,
 * so every link names a real route.
 */

/** The pushed-page header's glass back button. */
export const BackLink = createLink(BackAnchor);

/** A list row that opens another screen. */
export const RowLink = createLink(RowAnchor);

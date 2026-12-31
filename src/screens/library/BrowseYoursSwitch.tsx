import { Link } from "@tanstack/react-router";
import { cn } from "cn";

const segmentClass = cn(
  "flex h-9 flex-1 items-center justify-center rounded-full text-sm font-medium text-muted-foreground",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "data-[status=active]:bg-background data-[status=active]:text-foreground data-[status=active]:shadow-sm",
);

/**
 * Library's Browse / Yours switch: repertoires live inside Library. A segment
 * changes the view on the same screen, so it replaces the history entry and
 * doesn't slide like a pushed page.
 */
export function BrowseYoursSwitch() {
  return (
    <nav aria-label="Library views" className="mt-4 flex gap-1 rounded-full bg-muted p-1">
      <Link
        to="/library"
        replace
        viewTransition={false}
        activeOptions={{ exact: true }}
        className={segmentClass}
      >
        Browse
      </Link>
      <Link
        to="/library/repertoires"
        replace
        viewTransition={false}
        activeOptions={{ exact: true }}
        className={segmentClass}
      >
        Yours
      </Link>
    </nav>
  );
}

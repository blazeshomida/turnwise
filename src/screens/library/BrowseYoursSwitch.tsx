import { Link } from "@tanstack/react-router";
import { cn } from "cn";

const segmentClass = cn(
  "flex h-9 flex-1 items-center justify-center rounded-full text-sm font-medium text-muted-foreground",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  "data-[status=active]:bg-background data-[status=active]:text-foreground data-[status=active]:shadow-sm",
);

/** Library's Browse / Yours switch: repertoires live inside Library. */
export function BrowseYoursSwitch() {
  return (
    <nav
      aria-label="Library views"
      className="turnwise-library-switch mt-4 flex gap-1 rounded-full bg-muted p-1"
    >
      <Link to="/library" activeOptions={{ exact: true }} className={segmentClass}>
        Browse
      </Link>
      <Link to="/library/repertoires" activeOptions={{ exact: true }} className={segmentClass}>
        Yours
      </Link>
    </nav>
  );
}

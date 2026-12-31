import { Link } from "@tanstack/react-router";
import { cn } from "cn";
import { ChartLine, History } from "lucide-react";

import { glassClass } from "@/components/navigation/styles";
import { buttonVariants } from "@/components/ui/button";

const capsuleButtonClass = cn(
  buttonVariants({ variant: "ghost", size: "icon-lg" }),
  "touch-target-44 focus-outline-inset focus-visible:border-transparent focus-visible:ring-0",
);

/** Insights and History share one glass capsule top right. */
export function InsightsHistory({ sessionId }: { sessionId: string }) {
  return (
    <nav
      aria-label="Session insights and history"
      className={cn(
        "turnwise-solve-capsule flex h-11 flex-none items-center rounded-full px-0.5",
        glassClass,
      )}
    >
      <Link
        to="/solve/$sessionId/stats"
        params={{ sessionId }}
        className={capsuleButtonClass}
        aria-label="Insights"
      >
        <ChartLine aria-hidden="true" />
      </Link>
      <Link
        to="/solve/$sessionId/history"
        params={{ sessionId }}
        className={capsuleButtonClass}
        aria-label="History"
      >
        <History aria-hidden="true" />
      </Link>
    </nav>
  );
}

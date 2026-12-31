import type { ComponentProps } from "react";

import { createLink, useParams } from "@tanstack/react-router";
import { cn } from "cn";
import { Search } from "lucide-react";

import { roundActionClass } from "@/components/navigation/styles";
import { buttonVariants } from "@/components/ui/button";

/** The round button beside the tab bar, as an anchor to a search page. */
function RoundSearchAnchor({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      className={cn(buttonVariants({ size: "icon-lg" }), roundActionClass, className)}
      aria-label="Search"
    >
      <Search aria-hidden="true" />
    </a>
  );
}

const RoundSearchLink = createLink(RoundSearchAnchor);

/** Library's round button: opens Library's search page. */
export function LibrarySearchLink() {
  return <RoundSearchLink to="/library/search" />;
}

/** History's round button: opens the session's history search page. */
export function HistorySearchLink() {
  const sessionId = useParams({ strict: false }).sessionId;
  if (!sessionId) return null;
  return <RoundSearchLink to="/solve/$sessionId/history/search" params={{ sessionId }} />;
}

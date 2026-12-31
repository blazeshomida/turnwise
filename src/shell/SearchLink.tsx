import type { ComponentProps } from "react";

import { createLink } from "@tanstack/react-router";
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

/** The round button on every screen but the timer: opens the catalog search. */
export function LibrarySearchLink() {
  return <RoundSearchLink to="/library/search" />;
}

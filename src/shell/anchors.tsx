import type { ComponentProps } from "react";

import { cn } from "cn";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { glassClass } from "@/components/navigation/styles";
import { buttonVariants } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";

import { useReturnClick } from "./use-return";

const headerBackClass = cn(
  buttonVariants({ variant: "ghost", size: "icon-lg" }),
  "touch-target-44 focus-outline-inset focus-visible:border-transparent focus-visible:ring-0",
  glassClass,
);

/**
 * The pushed-page header's glass back button, as a plain anchor. Like iOS's
 * Back, a plain click returns to the previous screen in history, so it pops
 * the page; its link is the fallback when there is no previous screen.
 */
export function BackAnchor({
  label,
  className,
  href,
  onClick,
  ...props
}: ComponentProps<"a"> & { label: string }) {
  const returnClick = useReturnClick();
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        returnClick(event);
        onClick?.(event);
      }}
      className={cn(headerBackClass, className)}
      aria-label={`Back to ${label}`}
    >
      <ChevronLeft aria-hidden="true" />
    </a>
  );
}

/** A list row that opens another screen, as a plain anchor. */
export function RowAnchor({
  children,
  description,
  ...props
}: ComponentProps<"a"> & { description?: string | undefined }) {
  return (
    <Item render={<a {...props} />}>
      <ItemContent>
        {/* Long titles wrap onto more lines, as in iOS lists, rather than being cut off. */}
        <ItemTitle className="[overflow-wrap:anywhere] whitespace-normal">{children}</ItemTitle>
        {description ? <ItemDescription>{description}</ItemDescription> : null}
      </ItemContent>
      <ChevronRight aria-hidden="true" className="size-4 flex-none text-muted-foreground" />
    </Item>
  );
}

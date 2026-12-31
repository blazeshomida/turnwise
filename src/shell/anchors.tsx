import type { ComponentProps } from "react";

import { cn } from "cn";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { glassClass } from "@/components/navigation/styles";
import { buttonVariants } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";

const headerBackClass = cn(
  buttonVariants({ variant: "ghost", size: "icon-lg" }),
  "touch-target-44 focus-outline-inset focus-visible:border-transparent focus-visible:ring-0",
  glassClass,
);

/** The pushed-page header's glass back button, as a plain anchor. */
export function BackAnchor({
  label,
  className,
  ...props
}: ComponentProps<"a"> & { label: string }) {
  return (
    <a {...props} className={cn(headerBackClass, className)} aria-label={`Back to ${label}`}>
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
        <ItemTitle>{children}</ItemTitle>
        {description ? <ItemDescription>{description}</ItemDescription> : null}
      </ItemContent>
      <ChevronRight aria-hidden="true" className="size-4 flex-none text-muted-foreground" />
    </Item>
  );
}

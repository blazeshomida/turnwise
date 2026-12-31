import type { ComponentProps, CSSProperties, ReactNode, RefObject } from "react";

import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";

import { cornerSpringEase } from "./menu-motion";
import { ChromeIndent, PageIndent } from "./SheetIndent";

/** The action menus' spring as a CSS easing, for the transitions that move with them (ease-(--ease-corner-spring)). */
const themeStyle: CSSProperties & Record<`--${string}`, string> = {
  "--ease-corner-spring": cornerSpringEase,
};

interface LayoutProps {
  dark: boolean;
  portalContainer: RefObject<HTMLDivElement | null>;
  header: ReactNode;
  footer: ReactNode;
  /** Extra classes for the page and its centred column, such as room for a sidebar. */
  className?: string | undefined;
  frameClassName?: string | undefined;
  children: ReactNode;
}
export function Layout({
  dark,
  portalContainer,
  header,
  footer,
  className,
  frameClassName,
  children,
}: LayoutProps) {
  return (
    // The theme root is black, as behind an iOS sheet: it shows round the page while a
    // sheet pushes the page back.
    <div
      className={cn(
        "min-h-dvh bg-black text-foreground",
        dark ? "dark scheme-dark" : "scheme-light",
      )}
      style={themeStyle}
    >
      <Drawer.Provider>
        <PageIndent className={className}>
          {/* The page clears the safe areas and leaves room below for the floating chrome (72px + 24px). */}
          <div
            className={cn(
              "mx-auto min-h-dvh max-w-xl pt-[env(safe-area-inset-top,0px)] pr-[max(20px,env(safe-area-inset-right,0px))] pb-[calc(96px_+_env(safe-area-inset-bottom,0px))] pl-[max(20px,env(safe-area-inset-left,0px))]",
              frameClassName,
            )}
          >
            {header}
            <main>{children}</main>
          </div>
        </PageIndent>
        {footer ? <ChromeIndent>{footer}</ChromeIndent> : null}
        <div ref={portalContainer} />
      </Drawer.Provider>
    </div>
  );
}
export function LayoutFooter(props: ComponentProps<"footer">) {
  return (
    <footer
      {...props}
      className={cn(
        "group/chrome fixed right-[max(12px,env(safe-area-inset-right,0px))] bottom-[calc(12px_+_env(safe-area-inset-bottom,0px))] left-[max(12px,env(safe-area-inset-left,0px))] z-20 mx-auto flex max-w-105 items-end justify-center gap-2",
        props.className,
      )}
    />
  );
}

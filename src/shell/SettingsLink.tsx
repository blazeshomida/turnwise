import { Link } from "@tanstack/react-router";
import { cn } from "cn";
import { Settings } from "lucide-react";

import { glassClass } from "@/components/navigation/styles";

/**
 * Settings opens from the top right of each tab's first screen, as an account
 * or settings button does in iOS apps, instead of from a More tab.
 */
export function SettingsLink() {
  return (
    <Link
      to="/settings"
      className={cn(
        "relative flex size-11 flex-none items-center justify-center rounded-full text-foreground",
        glassClass,
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
      )}
      aria-label="Settings"
    >
      <Settings aria-hidden="true" className="size-5" />
    </Link>
  );
}

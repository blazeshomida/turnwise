import { useNavigate } from "@tanstack/react-router";
import { cn } from "cn";
import { ChevronDown, List, Pin, SlidersHorizontal } from "lucide-react";

import { glassClass } from "@/components/navigation/styles";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePortalContainer } from "@/shell/app-context";

import { pinnedSessions, sessionLabel } from "./sessions";

/**
 * The session button top left: pinned sessions first, then
 * every session, with this session's settings at the menu's foot.
 */
export function SessionMenu({ sessionId }: { sessionId: string }) {
  const container = usePortalContainer();
  const navigate = useNavigate();
  const label = sessionLabel(sessionId);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={cn(
              // It takes what the actions leave and truncates a long name, which assistive tech reads in full.
              "relative h-11 min-w-0 shrink gap-1.5 rounded-full px-4 text-base",
              glassClass,
            )}
            aria-label={`Session: ${label}`}
          />
        }
      >
        <span className="truncate">{label}</span>
        <ChevronDown aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        container={container}
        side="bottom"
        align="start"
        sideOffset={6}
        className="w-60 border border-border"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>Pinned</DropdownMenuLabel>
          {pinnedSessions.map((session) => (
            <DropdownMenuItem
              key={session.id}
              onClick={() => {
                // Switching sessions changes this screen in place, as a segmented control does:
                // the entry is replaced, so there's no slide and no extra step back.
                void navigate({
                  to: "/solve/$sessionId",
                  params: { sessionId: session.id },
                  replace: true,
                });
              }}
            >
              <Pin aria-hidden="true" />
              <span className="min-w-0 truncate">{sessionLabel(session.id)}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => void navigate({ to: "/solve/sessions" })}>
          <List aria-hidden="true" />
          All sessions
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            void navigate({ to: "/solve/$sessionId/settings", params: { sessionId } });
          }}
        >
          <SlidersHorizontal aria-hidden="true" />
          Session settings
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

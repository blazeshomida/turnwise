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
              "turnwise-session-button h-11 max-w-[60%] gap-1.5 rounded-full px-4 text-base",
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
        className="turnwise-session-menu w-60 border border-border"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>Pinned</DropdownMenuLabel>
          {pinnedSessions.map((session) => (
            <DropdownMenuItem
              key={session.id}
              onClick={() => {
                void navigate({ to: "/solve/$sessionId", params: { sessionId: session.id } });
              }}
            >
              <Pin aria-hidden="true" />
              {sessionLabel(session.id)}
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

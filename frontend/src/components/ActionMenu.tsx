"use client";

import { Fragment, type ReactNode } from "react";
import { Ellipsis } from "lucide-react";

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
import { cn } from "@/lib/utils";

// Each object in the actions array becomes one selectable menu option.
export type ActionMenuOption = {
  id: string;
  label: string;
  // An icon is optional and can be any React element, including a Lucide icon.
  icon?: ReactNode;
  onSelect: () => void;
  disabled?: boolean;
  destructive?: boolean;
  // Use this to visually separate groups of related options.
  separatorBefore?: boolean;
};

type ActionMenuProps = {
  actions: ActionMenuOption[];
  ariaLabel?: string;
  menuLabel?: string;
  triggerClassName?: string;
  contentClassName?: string;
};

export function ActionMenu({
  actions,
  ariaLabel = "Open actions menu",
  menuLabel,
  triggerClassName,
  contentClassName,
}: ActionMenuProps) {
  return (
    <DropdownMenu>
      {/* render makes the shadcn Button act as the menu trigger. */}
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={ariaLabel}
            className={triggerClassName}
            disabled={actions.length === 0}
            // This prevents a table row's click handler from also running.
            onClick={(event) => event.stopPropagation()}
          />
        }
      >
        <Ellipsis aria-hidden="true" />
      </DropdownMenuTrigger>

      {/* shadcn renders this content in a portal, so it floats over the table. */}
      <DropdownMenuContent
        align="end"
        side="bottom"
        className={cn("min-w-36", contentClassName)}
      >
        <DropdownMenuGroup>
        {menuLabel ? <DropdownMenuLabel>{menuLabel}</DropdownMenuLabel> : null}

        {actions.map((action) => (
          <Fragment key={action.id}>
            {action.separatorBefore ? <DropdownMenuSeparator /> : null}
            <DropdownMenuItem
              disabled={action.disabled}
              variant={action.destructive ? "destructive" : "default"}
              onClick={(event) => {
                // Portal events can still bubble through React, so stop them here too.
                event.stopPropagation();
                action.onSelect();
              }}
            >
              {action.icon}
              <span>{action.label}</span>
            </DropdownMenuItem>
          </Fragment>
        ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

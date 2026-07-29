"use client";

import { Fragment, type ReactNode } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// Each object in options becomes one choice in the open menu.
export type OptionSelectItem = {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  // Use this to divide options into visual groups.
  separatorBefore?: boolean;
};

type OptionSelectProps = {
  // label is the fixed trigger text, such as "Sort By:" or "Filter By:".
  label: string;
  options: OptionSelectItem[];
  placeholder?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  name?: string;
  disabled?: boolean;
  ariaLabel?: string;
  triggerClassName?: string;
  contentClassName?: string;
};

export function OptionSelect({
  label,
  options,
  placeholder = "Choose",
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  ariaLabel,
  triggerClassName,
  contentClassName,
}: OptionSelectProps) {
  // shadcn uses this list to display the selected option's label in the trigger.
  const selectItems = options.map((option) => ({
    value: option.value,
    label: option.label,
  }));

  return (
    <Select
      items={selectItems}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue: string | null) =>
        onValueChange?.(nextValue)
      }
      name={name}
      disabled={disabled}
    >
      {/* The arrow rotates when data-popup-open is added by shadcn. */}
      <SelectTrigger
        aria-label={ariaLabel ?? label}
        className={cn(
          "min-w-44 gap-3 [&>svg:last-child]:transition-transform [&[data-popup-open]>svg:last-child]:rotate-180",
          triggerClassName
        )}
      >
        <span className="font-semibold">{label}</span>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      {/* The portal makes the options float over the page instead of moving it. */}
      <SelectContent
        side="bottom"
        align="start"
        alignItemWithTrigger={false}
        className={cn("min-w-44", contentClassName)}
      >
        {options.map((option) => (
          <Fragment key={option.value}>
            {option.separatorBefore ? <SelectSeparator /> : null}
            <SelectItem value={option.value} disabled={option.disabled}>
              {option.icon}
              <span>{option.label}</span>
            </SelectItem>
          </Fragment>
        ))}
      </SelectContent>
    </Select>
  );
}

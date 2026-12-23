"use client";

import * as React from "react";
import { ChevronDownIcon, XIcon } from "lucide-react";
import {
  APPLIANCE_TYPE_OPTIONS,
  type ApplianceTypeOption,
} from "@/types/job-order";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ApplianceMultiSelectProps {
  value: ApplianceTypeOption[];
  onChange: (next: ApplianceTypeOption[]) => void;
}

export function ApplianceMultiSelect({
  value,
  onChange,
}: ApplianceMultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return APPLIANCE_TYPE_OPTIONS;
    return APPLIANCE_TYPE_OPTIONS.filter((opt) =>
      opt.toLowerCase().includes(q)
    );
  }, [search]);

  const toggleOption = (option: ApplianceTypeOption) => {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
    } else {
      onChange([...value, option]);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        type="button"
        className={cn(
          "flex min-h-9 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-left text-sm transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          value.length === 0 && "text-muted-foreground"
        )}
      >
        <div className="flex flex-1 flex-wrap items-center gap-1">
          {value.length === 0 ? (
            <span>Select appliance type(s)...</span>
          ) : (
            value.map((item) => (
              <Badge
                key={item}
                variant="secondary"
                className="gap-1 px-1.5 py-0.5 text-xs font-medium"
              >
                {item}
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Remove ${item}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleOption(item);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleOption(item);
                    }
                  }}
                  className="rounded-full p-0.5 hover:bg-muted-foreground/20"
                >
                  <XIcon className="size-3" />
                </span>
              </Badge>
            ))
          )}
        </div>
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>

      <PopoverContent align="start" className="w-80 p-2">
        <div className="flex flex-col gap-2">
          <Input
            placeholder="Search appliance types..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 text-sm"
          />
          <div className="max-h-64 space-y-0.5 overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <p className="py-3 text-center text-xs text-muted-foreground">
                No matching appliance type
              </p>
            ) : (
              filtered.map((option) => {
                const checked = value.includes(option);
                return (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent",
                      checked && "bg-accent/60 font-medium"
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleOption(option)}
                    />
                    <span className="flex-1">{option}</span>
                  </label>
                );
              })
            )}
          </div>
          {value.length > 0 && (
            <div className="flex items-center justify-between border-t pt-2">
              <span className="text-xs text-muted-foreground">
                {value.length} selected
              </span>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => onChange([])}
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

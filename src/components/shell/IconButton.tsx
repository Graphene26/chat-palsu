"use client"

import * as React from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { Kbd } from "./Kbd"

type Size = 24 | 28 | 32 | 36

const sizeClass: Record<Size, string> = {
  24: "size-6 rounded-md [&_svg]:size-3.5",
  28: "size-7 rounded-md [&_svg]:size-4",
  32: "size-8 rounded-lg [&_svg]:size-4",
  36: "size-9 rounded-lg [&_svg]:size-[18px]",
}

export interface IconButtonProps extends Omit<React.ComponentProps<"button">, "children"> {
  label: string
  shortcut?: string
  size?: Size
  pressed?: boolean
  tone?: "default" | "destructive"
  icon: React.ReactNode
  side?: "top" | "bottom" | "left" | "right"
}

/** Ghost icon button with tooltip and optional shortcut (DESIGN.md §6.2). */
export function IconButton({
  label,
  shortcut,
  size = 32,
  pressed,
  tone = "default",
  icon,
  side = "bottom",
  className,
  ...props
}: IconButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          aria-pressed={pressed}
          className={cn(
            "inline-flex shrink-0 items-center justify-center text-foreground transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] outline-none",
            "hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_4%)]",
            "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:text-text-disabled disabled:hover:bg-transparent",
            "aria-pressed:bg-primary-soft aria-pressed:text-primary-text",
            tone === "destructive" && "text-destructive hover:bg-destructive-soft",
            sizeClass[size],
            className,
          )}
          {...props}
        >
          {icon}
        </button>
      </TooltipTrigger>
      <TooltipContent side={side}>
        {label}
        {shortcut ? <Kbd>{shortcut}</Kbd> : null}
      </TooltipContent>
    </Tooltip>
  )
}

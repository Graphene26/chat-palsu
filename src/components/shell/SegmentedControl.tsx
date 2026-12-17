"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface SegmentOption<T extends string> {
  value: T
  label: string
  icon?: React.ReactNode
  /** Render icon only; label becomes the accessible name. */
  iconOnly?: boolean
  disabled?: boolean
}

/** Radio-group style segmented control (DESIGN.md §6.5). Arrow keys move the selection. */
export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
  stretch,
}: {
  value: T
  onChange: (value: T) => void
  options: SegmentOption<T>[]
  label: string
  className?: string
  stretch?: boolean
}) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const enabled = options.filter((o) => !o.disabled)

  function onKeyDown(e: React.KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return
    e.preventDefault()
    const dir = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1
    const idx = enabled.findIndex((o) => o.value === value)
    const next = enabled[(idx + dir + enabled.length) % enabled.length]
    onChange(next.value)
    refs.current[options.indexOf(next)]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn("inline-flex h-8 items-center gap-0.5 rounded-lg bg-muted p-0.5", stretch && "flex w-full", className)}
    >
      {options.map((o, i) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.iconOnly ? o.label : undefined}
            title={o.iconOnly ? o.label : undefined}
            disabled={o.disabled}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "inline-flex h-7 items-center justify-center gap-1.5 rounded-md px-2.5 text-control font-medium text-muted-foreground outline-none",
              "transition-colors duration-[var(--dur-fast)] hover:text-foreground disabled:opacity-50",
              "focus-visible:ring-2 focus-visible:ring-ring/40",
              "[&_svg]:size-4 [&_svg]:shrink-0",
              o.iconOnly && "w-7 px-0",
              stretch && "flex-1",
              active &&
                "bg-card text-primary-text shadow-xs ring-1 ring-[color-mix(in_oklab,var(--primary)_20%,transparent)] hover:text-primary-text",
            )}
          >
            {o.icon}
            {o.iconOnly ? null : o.label}
          </button>
        )
      })}
    </div>
  )
}

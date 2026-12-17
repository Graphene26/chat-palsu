"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function InspectorSection({
  title,
  children,
  defaultOpen = true,
  actions,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
  actions?: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const id = React.useId()
  return (
    <section className="border-b border-border last:border-b-0">
      <div className="flex h-9 items-center pr-3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex h-9 flex-1 items-center gap-1.5 px-4 text-left text-micro font-medium tracking-[0.04em] text-muted-foreground uppercase outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset"
        >
          <ChevronDown
            className={cn("size-3.5 transition-transform duration-[var(--dur-base)]", !open && "-rotate-90")}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          {title}
        </button>
        {actions}
      </div>
      {open ? (
        <div id={id} className="flex flex-col gap-3 px-4 pt-1 pb-4">
          {children}
        </div>
      ) : null}
    </section>
  )
}

/** Compact label-left row (DESIGN.md §6.3 inline field row). */
export function FieldRow({ label, htmlFor, children, className }: { label: string; htmlFor?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-8 items-center gap-2", className)}>
      <label htmlFor={htmlFor} className="w-24 shrink-0 truncate text-control font-medium text-text-secondary">
        {label}
      </label>
      <div className="flex min-w-0 flex-1 items-center justify-end gap-2">{children}</div>
    </div>
  )
}

/** Stacked label above a control. */
export function Field({ label, htmlFor, helper, error, children }: { label: string; htmlFor?: string; helper?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-control font-medium text-text-secondary">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-caption text-destructive">{error}</p>
      ) : helper ? (
        <p className="text-caption text-muted-foreground">{helper}</p>
      ) : null}
    </div>
  )
}

export const inputClass = cn(
  "h-8 w-full min-w-0 rounded-lg border border-input bg-card px-2.5 text-control text-foreground outline-none",
  "placeholder:text-muted-foreground hover:border-border-strong",
  "focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--ring)_25%,transparent)]",
  "aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50",
)

export const TextInput = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(function TextInput({ className, ...props }, ref) {
  return <input ref={ref} type="text" className={cn(inputClass, className)} {...props} />
})

export const TextArea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(function TextArea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(inputClass, "field-sizing-content h-auto max-h-40 min-h-[72px] resize-none py-1.5 leading-5", className)}
      {...props}
    />
  )
})

/** Native select styled like the text input; reliable in every inspector context. */
export function SelectInput({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative w-full min-w-0">
      <select className={cn(inputClass, "appearance-none pr-8", className)} {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
    </div>
  )
}

export function SwitchRow({ label, checked, onChange, id }: { label: string; checked: boolean; onChange: (v: boolean) => void; id: string }) {
  return (
    <div className="flex min-h-8 items-center justify-between gap-2">
      <label htmlFor={id} className="flex-1 text-control font-medium text-text-secondary">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-[18px] w-8 shrink-0 items-center rounded-full outline-none transition-colors duration-[var(--dur-base)]",
          "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          checked ? "bg-primary hover:bg-primary-hover" : "bg-border-strong hover:bg-text-disabled",
        )}
      >
        <span
          className={cn(
            "block size-3.5 rounded-full bg-white shadow-xs transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] dark:bg-[#fafafa]",
            checked ? "translate-x-4" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  )
}

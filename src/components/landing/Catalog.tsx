"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { platforms } from "@/platforms/registry"
import { previewProject } from "@/store/sample"
import { cn } from "@/lib/utils"
import { CanvasPreview } from "./CanvasPreview"

type Format = "all" | "dm" | "comments"

interface Entry {
  key: string
  format: Exclude<Format, "all">
  name: string
  meta: string
  platformId: (typeof platforms)[number]["id"]
  ready: boolean
}

const ENTRIES: Entry[] = [
  ...platforms.map((p) => ({ key: `${p.id}-dm`, format: "dm" as const, name: p.name, meta: p.blurb, platformId: p.id, ready: true })),
  { key: "instagram-comments", format: "comments", name: "Instagram comments", meta: "Not built yet", platformId: "instagram", ready: false },
  { key: "tiktok-comments", format: "comments", name: "TikTok comments", meta: "Not built yet", platformId: "tiktok", ready: false },
]

const CHIPS: { value: Format; label: string }[] = [
  { value: "all", label: "All" },
  { value: "dm", label: "Direct messages" },
  { value: "comments", label: "Comments" },
]

export function Catalog() {
  const [format, setFormat] = React.useState<Format>("all")
  const shown = ENTRIES.filter((e) => format === "all" || e.format === format)

  return (
    <>
      <div role="group" aria-label="Filter layouts" className="mt-6 flex flex-wrap gap-2">
        {CHIPS.map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={format === c.value}
            onClick={() => setFormat(c.value)}
            className={cn(
              "h-8 rounded-full border px-3 text-control outline-none transition-colors duration-[var(--dur-fast)] focus-visible:ring-2 focus-visible:ring-ring/40",
              format === c.value ? "border-foreground bg-foreground text-background" : "border-border hover:border-border-strong hover:bg-accent",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((e) => (
          <li key={e.key}>
            <Card entry={e} />
          </li>
        ))}
      </ul>
    </>
  )
}

function Card({ entry }: { entry: Entry }) {
  const platform = platforms.find((p) => p.id === entry.platformId)!
  const { Logo } = platform
  const body = (
    <>
      <div className="stage relative flex aspect-[4/3] justify-center overflow-hidden border-b border-border pt-5">
        {entry.ready ? (
          <div className="transition-transform duration-[var(--dur-base)] group-hover:scale-[1.02]">
            <CanvasPreview project={previewProject(entry.platformId)} scale={0.5} cropHeight={300} />
          </div>
        ) : (
          <p className="self-center px-6 text-center text-caption text-text-secondary">This layout is planned. The studio does not make it yet.</p>
        )}
      </div>
      <div className="flex items-start gap-2 px-4 py-3">
        <span className="mt-0.5 shrink-0">
          <Logo size={16} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-control font-medium">{entry.name}</span>
          <span className="block text-caption text-muted-foreground">{entry.meta}</span>
        </span>
        {entry.ready ? (
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <span className="shrink-0 rounded-sm bg-muted px-1.5 text-caption leading-5 font-medium text-muted-foreground">Soon</span>
        )}
      </div>
    </>
  )
  const frame = "group block overflow-hidden rounded-xl border border-border bg-card"
  if (!entry.ready) return <div className={frame}>{body}</div>
  return (
    <Link
      href={`/studio?platform=${entry.platformId}`}
      aria-label={`Open ${entry.name} in the studio`}
      className={cn(
        frame,
        "outline-none transition-[border-color,box-shadow] duration-[var(--dur-base)] hover:border-border-strong hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring/40",
      )}
    >
      {body}
    </Link>
  )
}

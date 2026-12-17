import type { Participant } from "@/types/project"
import { initials } from "@/platforms/shared/CanvasAvatar"
import { cn } from "@/lib/utils"

/** Shell-side avatar (Layer A): picture or neutral initials. */
export function ShellAvatar({ person, size = 20, className }: { person: Participant; size?: number; className?: string }) {
  const style = { width: size, height: size, fontSize: Math.max(9, Math.round(size * 0.42)) }
  if (person.avatar) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={person.avatar} alt="" width={size} height={size} style={style} className={cn("shrink-0 rounded-full object-cover", className)} />
  }
  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium",
        person.isMe ? "bg-foreground text-background" : "bg-muted text-text-secondary ring-1 ring-border-strong ring-inset",
        className,
      )}
    >
      {initials(person.name)}
    </span>
  )
}

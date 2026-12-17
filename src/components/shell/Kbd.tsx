export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd data-slot="kbd" className="rounded-sm bg-background/15 px-1 font-mono text-[11px] leading-4 font-medium">
      {children}
    </kbd>
  )
}

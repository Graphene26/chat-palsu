"use client"

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { useMediaQuery } from "@/hooks/use-media-query"
import { usePersistence } from "@/hooks/use-persistence"
import { useShortcuts } from "@/hooks/use-shortcuts"
import { useDevHandle } from "@/hooks/use-dev-handle"
import { useUiStore } from "@/store/ui"
import { TopBar } from "./TopBar"
import { LeftPanel } from "./LeftPanel"
import { Stage } from "./Stage"
import { Inspector } from "./Inspector"
import { ExportDialog } from "./ExportDialog"

export function Studio() {
  usePersistence()
  useShortcuts()
  useDevHandle()
  const wideLeft = useMediaQuery("(min-width: 1024px)", true)
  const wideInspector = useMediaQuery("(min-width: 768px)", true)
  const leftOpen = useUiStore((s) => s.leftOpen)
  const setLeftOpen = useUiStore((s) => s.setLeftOpen)
  const inspectorOpen = useUiStore((s) => s.inspectorOpen)
  const setInspectorOpen = useUiStore((s) => s.setInspectorOpen)

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <TopBar compactLeft={!wideLeft} compactInspector={!wideInspector} />
      <div className="flex min-h-0 flex-1">
        {wideLeft ? (
          <aside aria-label="Conversation" className="flex w-60 shrink-0 flex-col border-r border-border bg-sidebar xl:w-[280px]">
            <LeftPanel className="flex-1" />
          </aside>
        ) : (
          <Sheet open={leftOpen} onOpenChange={setLeftOpen}>
            <SheetContent side="left" className="w-[300px] gap-0 bg-sidebar p-0 shadow-modal">
              <SheetTitle className="sr-only">Conversation</SheetTitle>
              <SheetDescription className="sr-only">People and messages in this chat</SheetDescription>
              <LeftPanel className="h-full pt-10" />
            </SheetContent>
          </Sheet>
        )}
        <main className="flex min-w-0 flex-1">
          <Stage />
        </main>
        {wideInspector ? (
          <aside aria-label="Inspector" className="flex w-72 shrink-0 flex-col border-l border-border bg-sidebar xl:w-80">
            <Inspector className="flex-1" />
          </aside>
        ) : (
          <Sheet open={inspectorOpen} onOpenChange={setInspectorOpen}>
            <SheetContent side="bottom" className="max-h-[70vh] gap-0 rounded-t-xl bg-sidebar p-0 shadow-modal">
              <SheetTitle className="sr-only">Inspector</SheetTitle>
              <SheetDescription className="sr-only">Edit the selected message, chat and device</SheetDescription>
              <Inspector className="h-[70vh] pt-8" />
            </SheetContent>
          </Sheet>
        )}
      </div>
      <ExportDialog />
    </div>
  )
}

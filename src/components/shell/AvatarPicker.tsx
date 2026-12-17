"use client"

import { ImageUp, X } from "lucide-react"
import { toast } from "sonner"
import type { Participant } from "@/types/project"
import { pickImage } from "@/lib/file"
import { ShellAvatar } from "./ShellAvatar"
import { IconButton } from "./IconButton"

export function AvatarPicker({ person, onChange }: { person: Participant; onChange: (dataUrl: string) => void }) {
  async function upload() {
    try {
      const url = await pickImage()
      if (url) onChange(url)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "The image could not be used.")
    }
  }
  return (
    <div className="flex items-center gap-2">
      <ShellAvatar person={person} size={40} />
      <button
        type="button"
        onClick={upload}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-transparent px-3 text-control font-medium outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        <ImageUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
        {person.avatar ? "Replace" : "Upload"}
      </button>
      {person.avatar ? <IconButton size={28} label="Remove picture" icon={<X strokeWidth={1.75} />} onClick={() => onChange("")} /> : null}
    </div>
  )
}

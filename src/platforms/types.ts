import type { ComponentType } from "react"
import type { Participant, PlatformId, Project, Receipt, StatusKind } from "@/types/project"

export interface RendererProps {
  project: Project
  me: Participant
  them: Participant
}

export interface PlatformCapabilities {
  /** Receipt states this platform can show, in order. Empty means no per-message receipt. */
  receipts: Receipt[]
  receiptLabels: Record<Receipt, string>
  reactions: boolean
  reply: boolean
  voice: boolean
  image: boolean
  sticker: boolean
  handle: boolean
  verified: boolean
  wallpaper: boolean
  statusKinds: StatusKind[]
}

export interface PlatformDef {
  id: PlatformId
  name: string
  /** Short line for catalog cards. */
  blurb: string
  Logo: ComponentType<{ size?: number }>
  Renderer: ComponentType<RendererProps>
  capabilities: PlatformCapabilities
}

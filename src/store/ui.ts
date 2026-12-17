import { create } from "zustand"

export type InspectorTab = "message" | "chat" | "device"
export type SaveStatus = "loading" | "saved" | "saving" | "error"

interface UiState {
  selectedId: string | null
  inspectorTab: InspectorTab
  zoom: number
  /** When true the stage keeps the device fitted to the available space. */
  fit: boolean
  leftOpen: boolean
  inspectorOpen: boolean
  exportOpen: boolean
  editorMode: "write" | "bulk"
  saveStatus: SaveStatus
  select: (id: string | null) => void
  setInspectorTab: (tab: InspectorTab) => void
  setZoom: (zoom: number) => void
  setFit: (fit: boolean) => void
  setLeftOpen: (open: boolean) => void
  setInspectorOpen: (open: boolean) => void
  setExportOpen: (open: boolean) => void
  setEditorMode: (mode: "write" | "bulk") => void
  setSaveStatus: (status: SaveStatus) => void
}

export const ZOOM_MIN = 0.25
export const ZOOM_MAX = 2

export const useUiStore = create<UiState>()((set) => ({
  selectedId: null,
  inspectorTab: "chat",
  zoom: 1,
  fit: true,
  leftOpen: false,
  inspectorOpen: false,
  exportOpen: false,
  editorMode: "write",
  saveStatus: "loading",
  select: (id) => set(id ? { selectedId: id, inspectorTab: "message" } : { selectedId: null }),
  setInspectorTab: (inspectorTab) => set({ inspectorTab }),
  setZoom: (zoom) => set({ zoom: Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(zoom * 100) / 100)), fit: false }),
  setFit: (fit) => set({ fit }),
  setLeftOpen: (leftOpen) => set({ leftOpen }),
  setInspectorOpen: (inspectorOpen) => set({ inspectorOpen }),
  setExportOpen: (exportOpen) => set({ exportOpen }),
  setEditorMode: (editorMode) => set({ editorMode }),
  setSaveStatus: (saveStatus) => set({ saveStatus }),
}))

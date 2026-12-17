import { get, set } from "idb-keyval"
import type { Project } from "@/types/project"
import { blankProject } from "./sample"

const KEY = "fcs:project:current"
const VERSION = 1

interface Stored {
  version: number
  project: Project
}

export async function loadStoredProject(): Promise<Project | null> {
  const stored = (await get(KEY)) as Stored | undefined
  if (!stored || stored.version !== VERSION || !stored.project) return null
  return migrate(stored.project)
}

export async function saveProject(project: Project): Promise<void> {
  await set(KEY, { version: VERSION, project } satisfies Stored)
}

/** Fills fields added after a project was saved, so old saves keep loading. */
function migrate(project: Project): Project {
  const base = blankProject(project.id)
  return {
    ...base,
    ...project,
    appearance: {
      ...base.appearance,
      ...project.appearance,
      statusBar: { ...base.appearance.statusBar, ...project.appearance?.statusBar },
    },
  }
}

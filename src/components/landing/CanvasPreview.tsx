import type { Project } from "@/types/project"
import { ChatCanvas } from "@/components/shell/ChatCanvas"
import { deviceSize } from "@/platforms/shared/device"

/**
 * A static, scaled render of the real chat canvas (not a screenshot), so previews always match the editor.
 * `cropHeight` shows only the top part of the phone.
 */
export function CanvasPreview({ project, scale, cropHeight }: { project: Project; scale: number; cropHeight?: number }) {
  const { w, h } = deviceSize(project.appearance.device, "frame")
  const height = cropHeight ?? h * scale
  return (
    <div aria-hidden="true" className="pointer-events-none relative shrink-0 overflow-hidden select-none" style={{ width: w * scale, height }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${scale})` }} inert>
        <ChatCanvas project={project} />
      </div>
    </div>
  )
}

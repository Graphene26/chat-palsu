import type { ReactNode } from "react"
import type { DeviceKind, StatusBarSettings } from "@/types/project"
import { StatusBar } from "./StatusBar"

export function DeviceFrame({
  device,
  statusBar,
  children,
}: {
  device: DeviceKind
  statusBar: StatusBarSettings
  children: ReactNode
}) {
  return (
    <div className={`cv-device cv-device-${device}`}>
      <div className="cv-screen">
        <StatusBar device={device} settings={statusBar} />
        {device === "iphone" ? <span className="cv-island" aria-hidden="true" /> : null}
        {device === "android" ? <span className="cv-punch" aria-hidden="true" /> : null}
        <div className="cv-app">{children}</div>
        {device !== "none" ? <span className="cv-home" aria-hidden="true" /> : null}
      </div>
    </div>
  )
}

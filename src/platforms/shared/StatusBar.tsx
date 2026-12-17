import type { DeviceKind, StatusBarSettings } from "@/types/project"

function Signal() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
      <rect x="0" y="8" width="3" height="4" rx="0.8" fill="currentColor" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" fill="currentColor" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" fill="currentColor" />
      <rect x="15" y="0" width="3" height="12" rx="0.8" fill="currentColor" />
    </svg>
  )
}

function Wifi() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
      <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4C5.2.4 2.7 1.5.8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Z" fill="currentColor" />
      <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.8 7 7 0 0 0 3.2 5.7L4.4 7C5.4 6.1 6.6 5.6 8 5.6Z" fill="currentColor" />
      <path d="M8 9c.6 0 1.1.2 1.5.6L8 11.4 6.5 9.6C6.9 9.2 7.4 9 8 9Z" fill="currentColor" />
    </svg>
  )
}

function Battery({ level, charging }: { level: number; charging: boolean }) {
  const pct = Math.max(0, Math.min(100, level))
  const w = Math.max(1.5, (pct / 100) * 19)
  const low = pct <= 20 && !charging
  return (
    <svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true">
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="2" y="2" width={w} height="9" rx="2" fill={low ? "#ff3b30" : charging ? "#34c759" : "currentColor"} />
      <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" fillOpacity="0.4" />
    </svg>
  )
}

export function StatusBar({ device, settings }: { device: DeviceKind; settings: StatusBarSettings }) {
  const android = device === "android"
  return (
    <div className={`cv-statusbar ${android ? "cv-statusbar-android" : "cv-statusbar-ios"}`}>
      <div className="cv-statusbar-left">
        <span className="cv-statusbar-time">{settings.time}</span>
        {android && settings.carrier ? <span className="cv-statusbar-carrier">{settings.carrier}</span> : null}
      </div>
      <div className="cv-statusbar-right">
        <Signal />
        <Wifi />
        {android ? <span className="cv-statusbar-pct">{Math.round(settings.battery)}%</span> : null}
        <Battery level={settings.battery} charging={settings.charging} />
      </div>
    </div>
  )
}

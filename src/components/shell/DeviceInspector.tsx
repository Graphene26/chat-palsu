"use client"

import type { DeviceKind } from "@/types/project"
import { useProjectStore } from "@/store/project"
import { Field, FieldRow, InspectorSection, SelectInput, SwitchRow, TextInput } from "./fields"

export function DeviceInspector() {
  const appearance = useProjectStore((s) => s.project.appearance)
  const setAppearance = useProjectStore((s) => s.setAppearance)
  const setStatusBar = useProjectStore((s) => s.setStatusBar)
  const { statusBar } = appearance

  return (
    <div>
      <InspectorSection title="Device">
        <FieldRow label="Frame" htmlFor="dev-frame">
          <SelectInput id="dev-frame" value={appearance.device} onChange={(e) => setAppearance({ device: e.target.value as DeviceKind })}>
            <option value="iphone">iPhone</option>
            <option value="android">Android</option>
            <option value="none">No frame</option>
          </SelectInput>
        </FieldRow>
      </InspectorSection>
      <InspectorSection title="Status bar">
        <FieldRow label="Time" htmlFor="dev-time">
          <TextInput id="dev-time" className="font-mono" value={statusBar.time} maxLength={8} onChange={(e) => setStatusBar({ time: e.target.value })} />
        </FieldRow>
        <Field label="Battery" htmlFor="dev-battery">
          <div className="flex items-center gap-3">
            <input
              id="dev-battery"
              type="range"
              min={1}
              max={100}
              value={statusBar.battery}
              onChange={(e) => setStatusBar({ battery: Number(e.target.value) })}
              className="range-input flex-1"
              style={{ "--pct": `${statusBar.battery}%` } as React.CSSProperties}
            />
            <span className="w-10 text-right font-mono text-caption text-muted-foreground">{statusBar.battery}%</span>
          </div>
        </Field>
        <SwitchRow id="dev-charging" label="Charging" checked={statusBar.charging} onChange={(charging) => setStatusBar({ charging })} />
        {appearance.device === "android" ? (
          <FieldRow label="Carrier" htmlFor="dev-carrier">
            <TextInput id="dev-carrier" value={statusBar.carrier} maxLength={16} onChange={(e) => setStatusBar({ carrier: e.target.value })} />
          </FieldRow>
        ) : null}
      </InspectorSection>
    </div>
  )
}

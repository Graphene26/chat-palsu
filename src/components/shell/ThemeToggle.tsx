"use client"

import { SunMoon } from "lucide-react"
import { useAppTheme } from "@/lib/app-theme"
import { IconButton } from "./IconButton"

/** Switches the app shell theme (data-app-theme). The chat canvas keeps its own theme. */
export function ThemeToggle({ size = 28, className }: { size?: 24 | 28 | 32 | 36; className?: string }) {
  const [theme, setTheme] = useAppTheme()
  return (
    <IconButton
      size={size}
      className={className}
      label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      icon={<SunMoon strokeWidth={1.75} absoluteStrokeWidth />}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    />
  )
}

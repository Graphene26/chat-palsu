// Display labels only. The tooltip shows ⌘ on macOS and Ctrl elsewhere.
export const mod = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl+"

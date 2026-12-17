const MAX_SIDE = 1200

/** Reads an image file as a data URL, downscaled so projects stay small in IndexedDB. */
export async function readImageFile(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("That file is not an image.")
  if (file.size > 15 * 1024 * 1024) throw new Error("Image is larger than 15 MB.")
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error("The image could not be read."))
      el.src = url
    })
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.max(1, Math.round(img.naturalWidth * scale))
    const h = Math.max(1, Math.round(img.naturalHeight * scale))
    const canvas = document.createElement("canvas")
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("The image could not be processed.")
    ctx.drawImage(img, 0, 0, w, h)
    return canvas.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", 0.88)
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Opens the native file picker and resolves with the chosen image as a data URL (or null). */
export function pickImage(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return resolve(null)
      try {
        resolve(await readImageFile(file))
      } catch (e) {
        reject(e)
      }
    }
    input.click()
  })
}

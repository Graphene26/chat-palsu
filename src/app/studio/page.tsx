import type { Metadata } from "next"
import { Studio } from "@/components/shell/Studio"

export const metadata: Metadata = {
  title: "Studio · Fake Chat Studio",
}

export default function StudioPage() {
  return (
    <>
      <h1 className="sr-only">Fake Chat Studio editor</h1>
      <Studio />
    </>
  )
}

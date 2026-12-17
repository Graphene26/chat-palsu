import type { Metadata } from "next"
import { Studio } from "@/components/shell/Studio"

export const metadata: Metadata = {
  title: "Studio · Chat Palsu",
}

export default function StudioPage() {
  return (
    <>
      <h1 className="sr-only">Chat Palsu editor</h1>
      <Studio />
    </>
  )
}

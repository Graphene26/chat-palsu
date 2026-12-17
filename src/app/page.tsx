import Link from "next/link"
import { ThemeToggle } from "@/components/shell/ThemeToggle"
import { CanvasPreview } from "@/components/landing/CanvasPreview"
import { Catalog } from "@/components/landing/Catalog"
import { ME_ID, sampleProject } from "@/store/sample"
import { serializeScript } from "@/lib/bulk-parser"

const hero = sampleProject()
const scriptDemo = { ...sampleProject(), platform: "instagram" as const }
const script = serializeScript(scriptDemo.messages, ME_ID)

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1200px] items-center gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/40">
            <span className="brand-mark size-6 rounded-md" aria-hidden="true" />
            <span className="text-title font-semibold tracking-[-0.01em]">Fake Chat Studio</span>
          </Link>
          <div className="ml-auto flex items-center gap-1">
            <a href="#layouts" className="hidden h-8 items-center rounded-lg px-3 text-control text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 sm:inline-flex">
              Layouts
            </a>
            <a href="#script" className="hidden h-8 items-center rounded-lg px-3 text-control text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 sm:inline-flex">
              Script mode
            </a>
            <ThemeToggle size={32} />
            <Link
              href="/studio"
              className="ml-1 inline-flex h-8 items-center rounded-lg border border-border px-3 text-control font-medium outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              Studio
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <section aria-labelledby="hero-title" className="grid items-center gap-10 pt-14 pb-14 md:grid-cols-[1fr_auto] md:gap-16 md:pt-20 md:pb-20">
          <div className="max-w-[560px]">
            <h1 id="hero-title" className="text-[36px] leading-[40px] font-semibold tracking-[-0.04em] sm:text-display">
              Chat screenshots for WhatsApp, Instagram and TikTok
            </h1>
            <p className="mt-5 text-lead text-muted-foreground">
              Write both sides of a conversation, set the clock, battery and read receipts, then export a PNG at up to 3x. It all runs in your
              browser and nothing is uploaded.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/studio"
                className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-body font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Open the studio
              </Link>
              <a
                href="#layouts"
                className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-body font-medium outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                See the three layouts
              </a>
            </div>
            <p className="mt-4 text-caption text-muted-foreground">Free, no account. Exports carry a small watermark that you can switch off.</p>
          </div>
          <div className="flex justify-center rounded-2xl border border-border bg-stage p-6 md:p-8">
            <CanvasPreview project={hero} scale={0.62} />
          </div>
        </section>

        <section id="layouts" aria-labelledby="layouts-title" className="scroll-mt-20 border-t border-border py-14 md:py-20">
          <h2 id="layouts-title" className="text-[26px] leading-8 font-semibold tracking-[-0.03em] sm:text-h2">
            Layouts
          </h2>
          <p className="mt-2 max-w-[620px] text-body text-muted-foreground">
            One conversation, drawn in each app&apos;s DM screen, light or dark. Switch layouts in the studio at any time and the messages stay.
          </p>
          <Catalog />
        </section>

        <section id="script" aria-labelledby="script-title" className="scroll-mt-20 border-t border-border py-14 md:py-20">
          <div className="grid items-start gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
            <div className="min-w-0 md:order-2">
              <h2 id="script-title" className="text-[26px] leading-8 font-semibold tracking-[-0.03em] sm:text-h2">
                Type the whole chat at once
              </h2>
              <p className="mt-2 max-w-[520px] text-body text-muted-foreground">
                Script mode takes one message per line. Start with <code className="font-mono text-control text-foreground">me:</code> or{" "}
                <code className="font-mono text-control text-foreground">them:</code>, add a time after an @, and use brackets for photos, voice notes
                and stickers. This script makes the chat shown here.
              </p>
              <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-card p-4 font-mono text-caption leading-6">{script}</pre>
            </div>
            <div className="flex justify-center rounded-2xl border border-border bg-stage p-6 md:order-1">
              <CanvasPreview project={scriptDemo} scale={0.5} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-8 text-caption text-muted-foreground sm:px-6 md:flex-row md:justify-between">
          <p>For mockups, tutorials, storyboards and design work. Do not use it to impersonate people or to mislead.</p>
          <p>Not affiliated with WhatsApp, Instagram or TikTok.</p>
        </div>
      </footer>
    </>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/landing/logo"

export function CtaFooter() {
  return (
    <>
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-12 text-center shadow-sm">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Give your team a Monday morning read-out worth reading
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
            Connect a repo in under two minutes. No credit card required.
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/login">Connect GitHub</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard">See a live demo</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Logo className="text-sm" />
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Cadence. A capstone project — not an
            active commercial product.
          </p>
        </div>
      </footer>
    </>
  )
}

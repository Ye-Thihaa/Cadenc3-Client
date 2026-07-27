import { GitCommitHorizontal } from "lucide-react"

export function Showcase() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          See your team&apos;s real velocity, not just their commit count.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
          One dashboard for the whole team, and a focused view for every
          individual — pulled straight from GitHub, updated automatically.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <span className="text-sm font-semibold">Team overview</span>
          <span className="text-xs text-muted-foreground">This week</span>
        </div>
        <div className="grid gap-4 p-6 md:grid-cols-4">
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-medium text-muted-foreground">Commits</p>
            <p className="mt-1 text-2xl font-semibold">142</p>
          </div>
          <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-4">
            <p className="text-xs font-medium text-destructive">Stale PRs</p>
            <p className="mt-1 text-2xl font-semibold text-destructive">3</p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-medium text-muted-foreground">Reviews given</p>
            <p className="mt-1 text-2xl font-semibold">38</p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-medium text-muted-foreground">Quality score</p>
            <p className="mt-1 text-2xl font-semibold">7.4 / 10</p>
          </div>
        </div>
        <div className="grid gap-4 px-6 pb-6 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-lg border border-border p-4">
            <p className="mb-4 text-sm font-medium">Commit activity</p>
            <div className="flex h-24 items-end gap-2">
              {[40, 65, 55, 85, 50, 100, 25].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-accent" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="rounded-lg border-l-4 border-l-accent bg-secondary/40 p-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <GitCommitHorizontal className="size-3.5" /> AI weekly summary
            </p>
            <p className="text-sm leading-relaxed">
              Team merged 12 PRs, up 18% from last week. One PR on
              api-gateway has been open 5 days without review.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

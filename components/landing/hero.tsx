import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  GitBranch,
  GitPullRequest,
  MessageSquare,
  KanbanSquare,
  FileText,
  Bell,
  Star,
  GitCommitHorizontal,
  CheckCircle2,
} from "lucide-react"

const orbitIcons = [
  { icon: GitBranch, style: { top: "6%", left: "18%" } },
  { icon: MessageSquare, style: { top: "6%", right: "18%" } },
  { icon: KanbanSquare, style: { top: "42%", left: "3%" } },
  { icon: FileText, style: { top: "42%", right: "3%" } },
  { icon: GitPullRequest, style: { bottom: "8%", left: "14%" } },
  { icon: Bell, style: { bottom: "8%", right: "14%" } },
]

export function Hero() {
  return (
    <section id="product" className="relative overflow-hidden px-6 pb-28 pt-20">
      {/* orbit rings */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto hidden h-[560px] w-[560px] -translate-y-16 md:block">
        <div className="absolute inset-0 rounded-full border border-border" />
        <div className="absolute inset-[80px] rounded-full border border-border" />
        <div className="absolute inset-0 animate-[spin-slow_40s_linear_infinite]">
          {orbitIcons.map(({ icon: Icon, style }, i) => (
            <div
              key={i}
              style={style}
              className="absolute flex size-11 items-center justify-center rounded-full border border-border bg-card shadow-sm animate-[spin-slow-reverse_40s_linear_infinite]"
            >
              <Icon className="size-5 text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <div className="mb-6 flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="size-4 fill-accent text-accent" /> Built for engineering teams
          </span>
          <span className="h-3 w-px bg-border" />
          <span>Connects directly to GitHub</span>
        </div>

        <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-6xl">
          Turn GitHub activity into team clarity
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
          DevPulse pulls commits, PRs, and reviews straight from GitHub and turns
          them into a plain-English weekly summary — so managers stop guessing
          and developers stop explaining themselves.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/login">Connect GitHub</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/dashboard">See a live demo</Link>
          </Button>
        </div>

        {/* floating activity card */}
        <div className="relative z-10 mx-auto mt-16 max-w-md rounded-xl border border-border bg-card p-3 text-left shadow-lg">
          <div className="flex items-center gap-3 border-b border-border/70 pb-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <GitCommitHorizontal className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                Sara Kim pushed 4 commits to{" "}
                <span className="text-muted-foreground">api-gateway</span>
              </p>
              <p className="text-xs text-muted-foreground">2 min ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-b border-border/70 py-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <CheckCircle2 className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                PR #482 merged by James Park{" "}
                <span className="text-muted-foreground">· 2 reviewers</span>
              </p>
              <p className="text-xs text-muted-foreground">14 min ago</p>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-destructive/70 text-[--destructive-foreground]">
              <Bell className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                PR #479 has been open 5 days with no review
              </p>
              <p className="text-xs text-muted-foreground">Flagged by weekly summary</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

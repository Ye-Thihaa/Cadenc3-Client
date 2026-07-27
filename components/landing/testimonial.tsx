import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Testimonial() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Results that speak for themselves
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight">
            Fewer status meetings. Faster reviews.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-muted-foreground">
            Teams using DevPulse catch stalled PRs before they become blockers,
            and spend the standup talking about what&apos;s next instead of
            what already happened.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-7 shadow-sm">
          <p className="text-lg leading-relaxed">
            &ldquo;Since rolling out DevPulse, our median PR review time{" "}
            <mark className="rounded bg-accent px-1 text-accent-foreground">
              dropped by 40%
            </mark>
            . The weekly summary is the first thing our leads read Monday
            morning.&rdquo;
          </p>

          <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
            <Avatar className="size-9">
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">Aria Chen</p>
              <p className="text-xs text-muted-foreground">
                Engineering Lead, Northwind
              </p>
            </div>
          </div>

          <svg viewBox="0 0 300 60" className="mt-6 w-full text-accent">
            <polyline
              points="0,15 50,20 100,32 150,28 200,42 250,38 300,50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Week 1</span>
            <span>Week 8</span>
          </div>
        </div>
      </div>
    </section>
  )
}

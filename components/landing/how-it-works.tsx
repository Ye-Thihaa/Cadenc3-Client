const steps = [
  {
    number: "01",
    title: "Connect GitHub",
    description: "Sign in with OAuth and pick the repos your team already works in. No config files, no agents to install.",
  },
  {
    number: "02",
    title: "We sync the activity",
    description: "Commits, PRs, reviews, and merge times sync automatically and stay current in the background.",
  },
  {
    number: "03",
    title: "Get the weekly read-out",
    description: "Every Monday, your team gets a plain-English summary and any PRs quietly flagged as stuck.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border/60 bg-secondary/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-14 text-balance text-center text-4xl font-semibold tracking-tight">
          Up and running before your next standup
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.number}>
              <span className="text-sm font-semibold text-accent">{s.number}</span>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

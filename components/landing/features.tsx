import { Sparkles, GitPullRequest, HeartPulse, Trophy } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI weekly summary",
    description:
      "Every Monday, DevPulse turns raw commit and PR data into a plain-English recap — no dashboards to dig through.",
    accent: "bg-accent text-accent-foreground",
  },
  {
    icon: GitPullRequest,
    title: "PR quality signal",
    description:
      "Flags vague commit messages and PRs that sat too long without review, before they become a real bottleneck.",
    accent: "bg-secondary text-secondary-foreground",
  },
  {
    icon: HeartPulse,
    title: "Burnout detection",
    description:
      "Surfaces late-night pushes and sudden activity drop-offs as a private signal for managers — never a public score.",
    accent: "bg-destructive text-[--destructive-foreground]",
  },
  {
    icon: Trophy,
    title: "Team leaderboard",
    description:
      "An optional, toggleable view of contribution trends — built to motivate, not to rank people against each other.",
    accent: "bg-primary text-primary-foreground",
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight">
          Everything a lead needs. Nothing that feels like surveillance.
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          DevPulse is built around one rule: metrics should help a team talk to
          each other, not replace the conversation.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <span className={`mb-4 flex size-10 items-center justify-center rounded-lg ${f.accent}`}>
              <f.icon className="size-5" />
            </span>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

"use client"

import { format } from "date-fns"
import {
  GitCommit,
  GitPullRequest,
  MessageSquare,
  Code,
  AlertTriangle,
  Sparkles,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/stat-card"
import { CommitActivityChart } from "@/components/commit-activity-chart"
import { PRStatusBadge } from "@/components/badges"
import {
  currentUser,
  commitActivityData,
  openPRs,
  commitQuality,
  aiSummary,
} from "@/lib/mock-data"


export default function DashboardPage() {
  const today = format(new Date(), "EEEE, MMMM d, yyyy")
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            {greeting}, {currentUser.name.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground">{today}</p>
        </div>
        <Badge variant="secondary">This Week</Badge>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Commits this week"
          value={14}
          change={{ value: 20, type: "increase" }}
          icon={GitCommit}
          iconColor="text-emerald-500"
        />
        <StatCard
          title="PRs merged"
          value={3}
          icon={GitPullRequest}
          iconColor="text-purple-500"
        />
        <StatCard
          title="Code reviews given"
          value={5}
          icon={MessageSquare}
          iconColor="text-blue-500"
        />
        <StatCard
          title="Lines changed"
          value="+1,240 / -380"
          icon={Code}
          iconColor="text-amber-500"
        />
      </div>

      {/* Commit Activity Chart */}
      <CommitActivityChart data={commitActivityData} title="Commit Activity (Last 14 Days)" />

      {/* PR Status Section */}
      <Card>
        <CardHeader>
          <CardTitle>PR Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {openPRs.map((pr) => (
              <div
                key={pr.id}
                className={`flex items-center justify-between rounded-lg border p-4 ${
                  pr.status === "warning" ? "border-amber-500/50 bg-amber-500/5" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <GitPullRequest
                    className={`h-5 w-5 ${
                      pr.status === "warning"
                        ? "text-amber-500"
                        : pr.status === "merged"
                        ? "text-purple-500"
                        : "text-blue-500"
                    }`}
                  />
                  <div>
                    <p className="font-medium">{pr.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {pr.status === "merged"
                        ? "Merged yesterday"
                        : `Open ${pr.daysOpen} days • ${pr.reviews} review${
                            pr.reviews !== 1 ? "s" : ""
                          }`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pr.status === "warning" && (
                    <span className="flex items-center gap-1 text-xs text-amber-500">
                      <AlertTriangle className="h-3 w-3" />
                      Possible blocker
                    </span>
                  )}
                  <PRStatusBadge status={pr.status} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Commit Message Quality */}
        <Card>
          <CardHeader>
            <CardTitle>Commit Message Quality</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Quality Score</span>
              <span className="text-2xl font-bold">{commitQuality.score}/10</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-emerald-500">Good ({commitQuality.breakdown.good}%)</span>
                <span className="text-amber-500">Vague ({commitQuality.breakdown.vague}%)</span>
                <span className="text-red-500">Lazy ({commitQuality.breakdown.lazy}%)</span>
              </div>
              <div className="flex h-2 overflow-hidden rounded-full">
                <div
                  className="bg-emerald-500"
                  style={{ width: `${commitQuality.breakdown.good}%` }}
                />
                <div
                  className="bg-amber-500"
                  style={{ width: `${commitQuality.breakdown.vague}%` }}
                />
                <div
                  className="bg-red-500"
                  style={{ width: `${commitQuality.breakdown.lazy}%` }}
                />
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">
                {commitQuality.flaggedCommits.length} vague commits flagged this week:
              </p>
              <div className="flex flex-wrap gap-2">
                {commitQuality.flaggedCommits.map((commit, i) => (
                  <code
                    key={i}
                    className="rounded bg-muted px-2 py-1 text-sm font-mono text-amber-500"
                  >
                    &quot;{commit}&quot;
                  </code>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Weekly Summary */}
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                AI Summary — Week of {aiSummary.weekOf}
              </CardTitle>
              <span className="text-xs text-muted-foreground">Generated by AI</span>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{aiSummary.content}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

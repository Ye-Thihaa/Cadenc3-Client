"use client"

import { use } from "react"
import { Clock, AlertTriangle, GitCommit, GitPullRequest, Eye } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CommitActivityChart } from "@/components/commit-activity-chart"
import { QualityBadge, PRStatusBadge } from "@/components/badges"
import {
  teamMembers,
  commitActivityData,
  commitQuality,
  memberCommits,
  memberPRs,
  memberReviews,
} from "@/lib/mock-data"

export default function MemberPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const member = teamMembers.find((m) => m.id === id) || teamMembers[0]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={member.avatar} />
            <AvatarFallback className="text-lg">
              {member.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">{member.name}</h1>
            <p className="text-muted-foreground">
              @{member.username} • {member.role}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="gap-1">
            <GitCommit className="h-3 w-3" />
            {member.commits} commits
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <GitPullRequest className="h-3 w-3" />
            {member.prs} PRs
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Eye className="h-3 w-3" />
            {member.reviews} reviews
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="commits">Commits</TabsTrigger>
          <TabsTrigger value="pull-requests">Pull Requests</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Commit Frequency Chart */}
          <CommitActivityChart
            data={commitActivityData}
            title="Commit Frequency (Last 14 Days)"
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {/* PR History */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Pull Requests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {memberPRs.slice(0, 5).map((pr) => (
                  <div
                    key={pr.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="font-medium">{pr.title}</p>
                      <p className="text-sm text-muted-foreground">
                        Opened {pr.dateOpened}
                      </p>
                    </div>
                    <PRStatusBadge status={pr.status} />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Commit Quality */}
            <Card>
              <CardHeader>
                <CardTitle>Commit Message Quality</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Quality Score
                  </span>
                  <span className="text-2xl font-bold">
                    {member.quality}/10
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-500">
                      Good ({commitQuality.breakdown.good}%)
                    </span>
                    <span className="text-amber-500">
                      Vague ({commitQuality.breakdown.vague}%)
                    </span>
                    <span className="text-red-500">
                      Lazy ({commitQuality.breakdown.lazy}%)
                    </span>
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
              </CardContent>
            </Card>
          </div>

          {/* Burnout Warning */}
          <div className="rounded-lg border border-amber-500/50 bg-amber-500/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20">
                <Clock className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <span className="font-medium text-amber-500">
                    Possible burnout signal
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  3 commits made after 10pm this week
                </p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="commits" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Commits</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SHA</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Repo</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Quality</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {memberCommits.map((commit) => (
                    <TableRow key={commit.sha}>
                      <TableCell className="font-mono text-sm">
                        {commit.sha}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {commit.message}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {commit.repo}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {commit.date}
                      </TableCell>
                      <TableCell>
                        <QualityBadge quality={commit.quality} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pull-requests" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {memberPRs.map((pr) => (
              <Card key={pr.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <PRStatusBadge status={pr.status} />
                    <span className="text-xs text-muted-foreground">
                      {pr.reviews} review{pr.reviews !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <h3 className="font-medium mb-2">{pr.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Opened {pr.dateOpened}</span>
                    <span>{pr.daysOpen} day{pr.daysOpen !== 1 ? "s" : ""} open</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Reviews Given</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {memberReviews.map((review, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div>
                      <p className="font-medium">{review.prTitle}</p>
                      <p className="text-sm text-muted-foreground">
                        by {review.author} • {review.date}
                      </p>
                    </div>
                    <Badge
                      variant={
                        review.reviewType === "approved"
                          ? "default"
                          : "secondary"
                      }
                      className={
                        review.reviewType === "approved"
                          ? "bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30"
                          : "bg-amber-500/20 text-amber-500 hover:bg-amber-500/30"
                      }
                    >
                      {review.reviewType === "approved"
                        ? "Approved"
                        : "Changes Requested"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

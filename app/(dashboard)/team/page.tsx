"use client"

import { useState } from "react"
import { format } from "date-fns"
import Link from "next/link"
import {
  GitCommit,
  GitPullRequest,
  MessageSquare,
  Clock,
  Users,
  X,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { StatCard } from "@/components/stat-card"
import { ContributionHeatmap } from "@/components/contribution-heatmap"
import { StatusBadge } from "@/components/badges"
import { teamMembers, teamStats, generateHeatmapData } from "@/lib/mock-data"

export default function TeamPage() {
  const [dateRange, setDateRange] = useState("this-week")
  const [compareOpen, setCompareOpen] = useState(false)
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const heatmapData = generateHeatmapData()

  const toggleMemberSelection = (memberId: string) => {
    if (selectedMembers.includes(memberId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== memberId))
    } else if (selectedMembers.length < 2) {
      setSelectedMembers([...selectedMembers, memberId])
    }
  }

  const getComparisonMembers = () => {
    return selectedMembers.map((id) =>
      teamMembers.find((m) => m.id === id)
    ).filter(Boolean)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Team Overview</h1>
          <p className="text-muted-foreground">
            {format(new Date(), "MMMM d, yyyy")}
          </p>
        </div>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="this-week">This Week</SelectItem>
            <SelectItem value="this-month">This Month</SelectItem>
            <SelectItem value="custom">Custom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total commits"
          value={teamStats.totalCommits}
          icon={GitCommit}
          iconColor="text-emerald-500"
        />
        <StatCard
          title="PRs merged"
          value={teamStats.prsMerged}
          icon={GitPullRequest}
          iconColor="text-purple-500"
        />
        <StatCard
          title="Avg review time"
          value={`${teamStats.avgReviewTime} days`}
          icon={Clock}
          iconColor="text-blue-500"
        />
        <StatCard
          title="Active contributors"
          value={teamStats.activeContributors}
          icon={Users}
          iconColor="text-amber-500"
        />
      </div>

      {/* Team Members Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Team Members</CardTitle>
          <Dialog open={compareOpen} onOpenChange={setCompareOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Compare members
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Compare Team Members</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Select 2 members to compare (selected: {selectedMembers.length}/2)
                </p>
                <div className="flex flex-wrap gap-2">
                  {teamMembers.map((member) => (
                    <Button
                      key={member.id}
                      variant={
                        selectedMembers.includes(member.id)
                          ? "default"
                          : "outline"
                      }
                      size="sm"
                      onClick={() => toggleMemberSelection(member.id)}
                    >
                      {member.name}
                    </Button>
                  ))}
                </div>

                {selectedMembers.length === 2 && (
                  <div className="grid grid-cols-2 gap-6 pt-4">
                    {getComparisonMembers().map((member) => (
                      <Card key={member!.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Avatar>
                              <AvatarImage src={member!.avatar} />
                              <AvatarFallback>
                                {member!.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{member!.name}</p>
                              <p className="text-sm text-muted-foreground">
                                @{member!.username}
                              </p>
                            </div>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Commits</span>
                              <span className="font-medium">{member!.commits}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">PRs merged</span>
                              <span className="font-medium">{member!.prs}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Reviews</span>
                              <span className="font-medium">{member!.reviews}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Quality</span>
                              <span className="font-medium">{member!.quality}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>GitHub</TableHead>
                <TableHead className="text-right">Commits</TableHead>
                <TableHead className="text-right">PRs</TableHead>
                <TableHead className="text-right">Reviews</TableHead>
                <TableHead className="text-right">Quality</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow
                  key={member.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => window.location.href = `/member/${member.id}`}
                >
                  <TableCell>
                    <Link
                      href={`/member/${member.id}`}
                      className="flex items-center gap-3"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{member.name}</span>
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    @{member.username}
                  </TableCell>
                  <TableCell className="text-right">{member.commits}</TableCell>
                  <TableCell className="text-right">{member.prs}</TableCell>
                  <TableCell className="text-right">{member.reviews}</TableCell>
                  <TableCell className="text-right">{member.quality}</TableCell>
                  <TableCell>
                    <StatusBadge status={member.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Activity Heatmap */}
      <ContributionHeatmap data={heatmapData} />
    </div>
  )
}

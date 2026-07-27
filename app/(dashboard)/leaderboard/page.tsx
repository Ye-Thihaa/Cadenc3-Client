"use client"

import { useState } from "react"
import { Star, GitMerge, Eye, Flame } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { leaderboardData } from "@/lib/mock-data"

const badgeIcons: Record<string, React.ReactNode> = {
  star: <Star className="h-3 w-3" />,
  "git-merge": <GitMerge className="h-3 w-3" />,
  eye: <Eye className="h-3 w-3" />,
  flame: <Flame className="h-3 w-3" />,
}

export default function LeaderboardPage() {
  const [competitiveMode, setCompetitiveMode] = useState(true)

  const top3 = leaderboardData.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Weekly Leaderboard</h1>
          <p className="text-muted-foreground">Week of May 12 - May 18, 2024</p>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id="competitive-mode"
            checked={competitiveMode}
            onCheckedChange={setCompetitiveMode}
          />
          <Label htmlFor="competitive-mode">Enable competitive mode</Label>
        </div>
      </div>

      {/* Podium Display */}
      {competitiveMode && (
        <Card>
          <CardHeader>
            <CardTitle>Top Performers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-center gap-4 py-8">
              {/* Second Place */}
              <div className="flex flex-col items-center">
                <Avatar className="h-16 w-16 ring-2 ring-gray-400">
                  <AvatarImage src={top3[1].avatar} />
                  <AvatarFallback>
                    {top3[1].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="mt-2 text-center">
                  <p className="font-semibold">{top3[1].name}</p>
                  <p className="text-sm text-muted-foreground">
                    {top3[1].points} pts
                  </p>
                </div>
                <div className="mt-2 flex h-20 w-24 items-center justify-center rounded-t-lg bg-gray-500/20">
                  <span className="text-3xl font-bold text-gray-400">2</span>
                </div>
              </div>

              {/* First Place */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <Avatar className="h-20 w-20 ring-4 ring-amber-500">
                    <AvatarImage src={top3[0].avatar} />
                    <AvatarFallback>
                      {top3[0].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white">
                    <Star className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <p className="font-semibold text-lg">{top3[0].name}</p>
                  <p className="text-sm text-muted-foreground">
                    {top3[0].points} pts
                  </p>
                </div>
                <div className="mt-2 flex h-28 w-28 items-center justify-center rounded-t-lg bg-amber-500/20">
                  <span className="text-4xl font-bold text-amber-500">1</span>
                </div>
              </div>

              {/* Third Place */}
              <div className="flex flex-col items-center">
                <Avatar className="h-16 w-16 ring-2 ring-amber-700">
                  <AvatarImage src={top3[2].avatar} />
                  <AvatarFallback>
                    {top3[2].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="mt-2 text-center">
                  <p className="font-semibold">{top3[2].name}</p>
                  <p className="text-sm text-muted-foreground">
                    {top3[2].points} pts
                  </p>
                </div>
                <div className="mt-2 flex h-16 w-24 items-center justify-center rounded-t-lg bg-amber-700/20">
                  <span className="text-3xl font-bold text-amber-700">3</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Full Leaderboard Table */}
      <Card>
        <CardHeader>
          <CardTitle>Full Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Rank</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Commits</TableHead>
                <TableHead className="text-right">PRs</TableHead>
                <TableHead className="text-right">Reviews</TableHead>
                <TableHead className="text-right">Quality</TableHead>
                <TableHead className="text-right">Points</TableHead>
                <TableHead>Badges</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboardData.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                        member.rank === 1
                          ? "bg-amber-500/20 text-amber-500"
                          : member.rank === 2
                          ? "bg-gray-400/20 text-gray-400"
                          : member.rank === 3
                          ? "bg-amber-700/20 text-amber-700"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {member.rank}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">
                          @{member.username}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{member.commits}</TableCell>
                  <TableCell className="text-right">{member.prs}</TableCell>
                  <TableCell className="text-right">{member.reviews}</TableCell>
                  <TableCell className="text-right">{member.quality}</TableCell>
                  <TableCell className="text-right font-semibold">
                    {member.points}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {member.badges.map((badge, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="gap-1 text-xs"
                          title={badge.name}
                        >
                          {badgeIcons[badge.icon]}
                          <span className="hidden md:inline">{badge.name}</span>
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Note */}
      <p className="text-center text-sm text-muted-foreground">
        Leaderboard can be hidden from developers in Settings
      </p>
    </div>
  )
}

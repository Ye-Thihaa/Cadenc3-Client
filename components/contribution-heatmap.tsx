"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface HeatmapData {
  date: string
  count: number
}

interface ContributionHeatmapProps {
  data: HeatmapData[]
}

export function ContributionHeatmap({ data }: ContributionHeatmapProps) {
  const { weeks, months } = useMemo(() => {
    const weeks: HeatmapData[][] = []
    let currentWeek: HeatmapData[] = []

    data.forEach((day, index) => {
      currentWeek.push(day)
      if (currentWeek.length === 7 || index === data.length - 1) {
        weeks.push(currentWeek)
        currentWeek = []
      }
    })

    // Get unique months from the data
    const monthSet = new Set<string>()
    data.forEach((day) => {
      const date = new Date(day.date)
      const monthYear = date.toLocaleDateString("en-US", {
        month: "short",
      })
      monthSet.add(monthYear)
    })

    return { weeks, months: Array.from(monthSet) }
  }, [data])

  const getColor = (count: number) => {
    if (count === 0) return "bg-muted"
    if (count <= 2) return "bg-emerald-900/30"
    if (count <= 4) return "bg-emerald-700/50"
    if (count <= 6) return "bg-emerald-600/70"
    return "bg-emerald-500"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-1 mb-2 text-xs text-muted-foreground">
          {months.map((month, i) => (
            <span key={i} className="flex-1">
              {month}
            </span>
          ))}
        </div>
        <div className="flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`h-3 w-3 rounded-sm ${getColor(day.count)}`}
                  title={`${day.date}: ${day.count} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="h-3 w-3 rounded-sm bg-muted" />
            <div className="h-3 w-3 rounded-sm bg-emerald-900/30" />
            <div className="h-3 w-3 rounded-sm bg-emerald-700/50" />
            <div className="h-3 w-3 rounded-sm bg-emerald-600/70" />
            <div className="h-3 w-3 rounded-sm bg-emerald-500" />
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  )
}

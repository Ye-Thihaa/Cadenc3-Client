import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUp, ArrowDown, type LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  change?: {
    value: number
    type: "increase" | "decrease"
  }
  icon: LucideIcon
  iconColor?: string
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor = "text-emerald-500",
}: StatCardProps) {
  return (
    <Card className="py-4">
      <CardContent className="flex items-center gap-4">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg bg-muted",
            iconColor
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">{value}</span>
            {change && (
              <span
                className={cn(
                  "flex items-center text-xs font-medium",
                  change.type === "increase"
                    ? "text-emerald-500"
                    : "text-red-500"
                )}
              >
                {change.type === "increase" ? (
                  <ArrowUp className="h-3 w-3" />
                ) : (
                  <ArrowDown className="h-3 w-3" />
                )}
                {change.value}%
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

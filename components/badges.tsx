import { cn } from "@/lib/utils"

interface QualityBadgeProps {
  quality: "good" | "vague" | "lazy"
  className?: string
}

export function QualityBadge({ quality, className }: QualityBadgeProps) {
  const variants = {
    good: "bg-emerald-500/20 text-emerald-500",
    vague: "bg-amber-500/20 text-amber-500",
    lazy: "bg-red-500/20 text-red-500",
  }

  const labels = {
    good: "Good",
    vague: "Vague",
    lazy: "Lazy",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variants[quality],
        className
      )}
    >
      {labels[quality]}
    </span>
  )
}

interface StatusBadgeProps {
  status: "active" | "blocker" | "low" | "inactive"
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    active: {
      dot: "bg-emerald-500",
      text: "text-emerald-500",
      label: "Active",
    },
    blocker: {
      dot: "bg-amber-500",
      text: "text-amber-500",
      label: "Has blocker",
    },
    low: {
      dot: "bg-red-500",
      text: "text-red-500",
      label: "Low activity",
    },
    inactive: {
      dot: "bg-gray-400",
      text: "text-gray-400",
      label: "Inactive",
    },
  }

  const variant = variants[status]

  return (
    <span
      className={cn("inline-flex items-center gap-1.5 text-sm", className)}
    >
      <span className={cn("h-2 w-2 rounded-full", variant.dot)} />
      <span className={variant.text}>{variant.label}</span>
    </span>
  )
}

interface PRStatusBadgeProps {
  status: "open" | "merged" | "closed" | "warning"
  className?: string
}

export function PRStatusBadge({ status, className }: PRStatusBadgeProps) {
  const variants = {
    open: "bg-blue-500/20 text-blue-500",
    merged: "bg-purple-500/20 text-purple-500",
    closed: "bg-gray-500/20 text-gray-400",
    warning: "bg-amber-500/20 text-amber-500",
  }

  const labels = {
    open: "Open",
    merged: "Merged",
    closed: "Closed",
    warning: "Open",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variants[status],
        className
      )}
    >
      {labels[status]}
    </span>
  )
}

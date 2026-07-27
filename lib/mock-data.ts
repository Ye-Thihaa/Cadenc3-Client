// Mock data for DevPulse analytics system

export const currentUser = {
  id: "1",
  name: "John Tan",
  username: "johntan",
  avatar: "/avatars/john.jpg",
  role: "Senior Developer",
  githubConnected: true,
}

export const teamMembers = [
  {
    id: "1",
    name: "John Tan",
    username: "johntan",
    avatar: "/avatars/john.jpg",
    role: "Senior Developer",
    commits: 18,
    prs: 5,
    reviews: 8,
    quality: 8.2,
    status: "active" as const,
  },
  {
    id: "2",
    name: "Sara Lim",
    username: "saralim",
    avatar: "/avatars/sara.jpg",
    role: "Developer",
    commits: 12,
    prs: 4,
    reviews: 3,
    quality: 6.1,
    status: "blocker" as const,
  },
  {
    id: "3",
    name: "Rafi Aziz",
    username: "rafiaziz",
    avatar: "/avatars/rafi.jpg",
    role: "Developer",
    commits: 9,
    prs: 2,
    reviews: 6,
    quality: 9.0,
    status: "active" as const,
  },
  {
    id: "4",
    name: "Maya Chen",
    username: "mayachen",
    avatar: "/avatars/maya.jpg",
    role: "Developer",
    commits: 14,
    prs: 4,
    reviews: 5,
    quality: 7.8,
    status: "active" as const,
  },
  {
    id: "5",
    name: "Dev Patel",
    username: "devpatel",
    avatar: "/avatars/dev.jpg",
    role: "Junior Developer",
    commits: 8,
    prs: 2,
    reviews: 2,
    quality: 5.5,
    status: "low" as const,
  },
  {
    id: "6",
    name: "Alex Wong",
    username: "alexwong",
    avatar: "/avatars/alex.jpg",
    role: "Developer",
    commits: 6,
    prs: 1,
    reviews: 1,
    quality: 4.2,
    status: "inactive" as const,
  },
]

export const commitActivityData = [
  { day: "Mon", commits: 3 },
  { day: "Tue", commits: 5 },
  { day: "Wed", commits: 2 },
  { day: "Thu", commits: 4 },
  { day: "Fri", commits: 1 },
  { day: "Sat", commits: 0 },
  { day: "Sun", commits: 0 },
  { day: "Mon", commits: 2 },
  { day: "Tue", commits: 4 },
  { day: "Wed", commits: 6 },
  { day: "Thu", commits: 3 },
  { day: "Fri", commits: 2 },
  { day: "Sat", commits: 1 },
  { day: "Sun", commits: 0 },
]

export const openPRs = [
  {
    id: "1",
    title: "feat: add GitHub OAuth integration",
    daysOpen: 2,
    reviews: 1,
    status: "open" as const,
  },
  {
    id: "2",
    title: "fix: resolve rate limit bug",
    daysOpen: 5,
    reviews: 0,
    status: "warning" as const,
  },
  {
    id: "3",
    title: "chore: update dependencies",
    daysOpen: 0,
    reviews: 2,
    status: "merged" as const,
  },
]

export const commitQuality = {
  score: 7.4,
  flaggedCommits: ["fix bug", "update"],
  breakdown: {
    good: 68,
    vague: 22,
    lazy: 10,
  },
}

export const aiSummary = {
  weekOf: "May 12",
  content:
    "You had a strong week — 14 commits across 3 repos, up 20% from last week. Your PR merge rate improved to 75%. Two commit messages were flagged as vague. One PR has been open for 5 days with no reviews — consider following up.",
}

export const teamStats = {
  totalCommits: 67,
  prsMerged: 18,
  avgReviewTime: 1.4,
  activeContributors: "5/6",
}

// Generate heatmap data for the last 3 months
export const generateHeatmapData = () => {
  const data = []
  const today = new Date()
  for (let i = 90; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toISOString().split("T")[0],
      count: Math.floor(Math.random() * 10),
    })
  }
  return data
}

export const memberCommits = [
  {
    sha: "a1b2c3d",
    message: "feat: implement user authentication flow",
    repo: "devpulse-app",
    date: "2024-05-14",
    quality: "good" as const,
  },
  {
    sha: "e4f5g6h",
    message: "fix: resolve login redirect issue",
    repo: "devpulse-app",
    date: "2024-05-14",
    quality: "good" as const,
  },
  {
    sha: "i7j8k9l",
    message: "fix bug",
    repo: "devpulse-api",
    date: "2024-05-13",
    quality: "vague" as const,
  },
  {
    sha: "m0n1o2p",
    message: "chore: update dependencies to latest versions",
    repo: "devpulse-app",
    date: "2024-05-13",
    quality: "good" as const,
  },
  {
    sha: "q3r4s5t",
    message: "update",
    repo: "devpulse-api",
    date: "2024-05-12",
    quality: "lazy" as const,
  },
  {
    sha: "u6v7w8x",
    message: "feat: add dashboard analytics component",
    repo: "devpulse-app",
    date: "2024-05-12",
    quality: "good" as const,
  },
  {
    sha: "y9z0a1b",
    message: "refactor: improve error handling in API routes",
    repo: "devpulse-api",
    date: "2024-05-11",
    quality: "good" as const,
  },
  {
    sha: "c2d3e4f",
    message: "docs: update README with setup instructions",
    repo: "devpulse-app",
    date: "2024-05-10",
    quality: "good" as const,
  },
]

export const memberPRs = [
  {
    id: "101",
    title: "feat: add GitHub OAuth integration",
    status: "open" as const,
    dateOpened: "2024-05-12",
    daysOpen: 2,
    reviews: 1,
  },
  {
    id: "102",
    title: "feat: implement dashboard analytics",
    status: "merged" as const,
    dateOpened: "2024-05-08",
    daysOpen: 3,
    reviews: 2,
  },
  {
    id: "103",
    title: "fix: resolve rate limit bug",
    status: "open" as const,
    dateOpened: "2024-05-09",
    daysOpen: 5,
    reviews: 0,
  },
  {
    id: "104",
    title: "chore: update dependencies",
    status: "merged" as const,
    dateOpened: "2024-05-10",
    daysOpen: 1,
    reviews: 1,
  },
  {
    id: "105",
    title: "refactor: improve API error handling",
    status: "closed" as const,
    dateOpened: "2024-05-05",
    daysOpen: 2,
    reviews: 3,
  },
]

export const memberReviews = [
  {
    prTitle: "feat: add user settings page",
    author: "Sara Lim",
    reviewType: "approved" as const,
    date: "2024-05-14",
  },
  {
    prTitle: "fix: correct timezone handling",
    author: "Maya Chen",
    reviewType: "changes_requested" as const,
    date: "2024-05-13",
  },
  {
    prTitle: "feat: implement notification system",
    author: "Rafi Aziz",
    reviewType: "approved" as const,
    date: "2024-05-12",
  },
  {
    prTitle: "chore: refactor utils module",
    author: "Dev Patel",
    reviewType: "approved" as const,
    date: "2024-05-11",
  },
  {
    prTitle: "feat: add search functionality",
    author: "Alex Wong",
    reviewType: "changes_requested" as const,
    date: "2024-05-10",
  },
]

export const leaderboardData = [
  {
    rank: 1,
    ...teamMembers[2], // Rafi Aziz
    points: 245,
    badges: [{ name: "Clean coder", icon: "star" }],
  },
  {
    rank: 2,
    ...teamMembers[0], // John Tan
    points: 220,
    badges: [{ name: "Most PRs merged", icon: "git-merge" }],
  },
  {
    rank: 3,
    ...teamMembers[3], // Maya Chen
    points: 198,
    badges: [{ name: "Top reviewer", icon: "eye" }],
  },
  {
    rank: 4,
    ...teamMembers[1], // Sara Lim
    points: 165,
    badges: [{ name: "Most active", icon: "flame" }],
  },
  {
    rank: 5,
    ...teamMembers[4], // Dev Patel
    points: 95,
    badges: [],
  },
  {
    rank: 6,
    ...teamMembers[5], // Alex Wong
    points: 45,
    badges: [],
  },
]

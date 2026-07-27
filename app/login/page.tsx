import { Github, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/landing/logo"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <Logo className="text-4xl" />
          <p className="text-muted-foreground">
            GitHub performance analytics for engineering teams
          </p>
        </div>

        {/* Login Buttons */}
        <div className="space-y-3">
          <Button asChild className="w-full gap-2" size="lg">
            <Link href="/dashboard">
              <Github className="h-5 w-5" />
              Continue with GitHub
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full gap-2" size="lg">
            <Link href="/dashboard">
              <Mail className="h-5 w-5" />
              Sign in with email
            </Link>
          </Button>
        </div>

        {/* Footer text */}
        <p className="text-sm text-muted-foreground">
          For project managers and developers
        </p>
      </div>
    </div>
  )
}

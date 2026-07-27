import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { TrustBar } from "@/components/landing/trust-bar"
import { Features } from "@/components/landing/features"
import { Showcase } from "@/components/landing/showcase"
import { Testimonial } from "@/components/landing/testimonial"
import { HowItWorks } from "@/components/landing/how-it-works"
import { FAQ } from "@/components/landing/faq"
import { CtaFooter } from "@/components/landing/cta-footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBar />
      <Features />
      <Showcase />
      <Testimonial />
      <HowItWorks />
      <FAQ />
      <CtaFooter />
    </main>
  )
}

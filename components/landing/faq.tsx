import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "Does this replace performance reviews?",
    a: "No. DevPulse surfaces activity trends and blockers — it's meant to inform a conversation between a manager and a developer, not to score or rank people automatically.",
  },
  {
    q: "Can developers see their own data?",
    a: "Yes. Every member has their own dashboard with the exact same data their manager sees. Nothing is hidden from the person it's about.",
  },
  {
    q: "Is the leaderboard mandatory?",
    a: "No — it's an opt-in view that any team can turn off entirely from settings.",
  },
  {
    q: "What GitHub data do you access?",
    a: "Commits, pull requests, reviews, and merge timing for the repos you explicitly connect. We never read private code contents beyond what's needed to compute these stats.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-10 text-balance text-center text-4xl font-semibold tracking-tight">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-left text-base font-medium">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

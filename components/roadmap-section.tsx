"use client"
/**
 * @fileoverview Product development and rollout roadmap section.
 */

import { Card } from "@/components/ui/card"
import { CheckCircle, Circle } from "lucide-react"

export default function RoadmapSection() {
  const phases = [
    {
      phase: "Phase 1",
      title: "Prototype & SIH 2025",
      timeline: "Current",
      status: "active",
      items: ["Prototype development", "Testing & validation", "SIH 2025 submission"],
    },
    {
      phase: "Phase 2",
      title: "Pilot Production",
      timeline: "Q1 2025",
      status: "upcoming",
      items: ["1,000 units production", "Beta testing", "Feedback collection"],
    },
    {
      phase: "Phase 3",
      title: "Market Launch",
      timeline: "Q2 2025",
      status: "upcoming",
      items: ["Full market launch", "B2B partnerships", "Retail distribution"],
    },
    {
      phase: "Phase 4",
      title: "Scaling & Expansion",
      timeline: "Q3-Q4 2025",
      status: "upcoming",
      items: ["10,000+ units/month", "International expansion", "New markets"],
    },
    {
      phase: "Phase 5",
      title: "IoT Integration",
      timeline: "2026",
      status: "upcoming",
      items: ["App connectivity", "Solar tracking", "Battery health monitoring"],
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Product Roadmap</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Our vision for the future of sustainable energy
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent" />

          <div className="space-y-12">
            {phases.map((phase, idx) => (
              <div key={idx} className={`flex gap-8 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                {/* Timeline dot */}
                <div className="hidden md:flex flex-1 justify-end pr-8">
                  {phase.status === "active" ? (
                    <CheckCircle className="w-8 h-8 text-primary bg-background rounded-full" />
                  ) : (
                    <Circle className="w-8 h-8 text-muted-foreground bg-background rounded-full" />
                  )}
                </div>

                {/* Content */}
                <Card className={`flex-1 p-6 ${phase.status === "active" ? "border-primary/50 bg-primary/5" : ""}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-primary">{phase.phase}</p>
                      <h3 className="text-xl font-bold">{phase.title}</h3>
                    </div>
                    <span className="text-sm font-semibold text-foreground/60">{phase.timeline}</span>
                  </div>
                  <ul className="space-y-2">
                    {phase.items.map((item, iidx) => (
                      <li key={iidx} className="text-foreground/70 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

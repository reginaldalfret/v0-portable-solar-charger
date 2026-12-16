"use client"
/**
 * @fileoverview Feasibility analysis section detailing cost, efficiency, and deployment.
 */

import { CheckCircle, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function FeasibilitySection() {
  const feasibility = [
    { title: "Cost Analysis", detail: "₹1,200 manufacturing, ₹2,499 retail" },
    { title: "Component Availability", detail: "All parts locally sourced" },
    { title: "Scalability", detail: "10,000 units/month production capacity" },
    { title: "Certifications", detail: "CE, FCC, RoHS compliant" },
  ]

  const challenges = [
    { challenge: "Weather dependency", solution: "Hybrid charging (solar + USB backup)" },
    { challenge: "Low efficiency", solution: "High-efficiency monocrystalline panels + MPPT" },
    { challenge: "Market adoption", solution: "Competitive pricing + 2-year warranty" },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Feasibility & Viability</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">Proven technical and business viability</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Feasibility */}
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-primary" />
              Feasibility Factors
            </h3>
            <div className="space-y-4">
              {feasibility.map((item, idx) => (
                <Card key={idx} className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-foreground/70">{item.detail}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-accent" />
              Challenges Solved
            </h3>
            <div className="space-y-4">
              {challenges.map((item, idx) => (
                <Card key={idx} className="p-6 border-l-4 border-l-accent hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2 text-accent">{item.challenge}</h4>
                  <p className="text-foreground/70">✓ {item.solution}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Business Model */}
        <Card className="mt-12 p-8 bg-muted/50">
          <h3 className="text-2xl font-bold mb-6">Business Model</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Revenue Streams", items: ["Direct sales", "B2B partnerships", "Government contracts"] },
              { title: "Pricing Tiers", items: ["Basic: ₹1,999", "Pro: ₹2,499", "Enterprise: Custom"] },
              { title: "Distribution", items: ["E-commerce", "Retail partners", "Institutional sales"] },
            ].map((section, idx) => (
              <div key={idx}>
                <h4 className="font-bold mb-3">{section.title}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, iidx) => (
                    <li key={iidx} className="text-foreground/70 flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

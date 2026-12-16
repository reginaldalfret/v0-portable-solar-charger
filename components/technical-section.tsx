"use client"
/**
 * @fileoverview Technical specifications and hardware architecture section.
 */

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function TechnicalSection() {
  const [expandedSpec, setExpandedSpec] = useState(0)

  const specs = [
    {
      title: "Solar Panel Specifications",
      details: [
        "Type: Monocrystalline silicon cells",
        "Efficiency: 23% conversion rate",
        "Output: 15W peak power",
        "Area: 0.065 m²",
        "Temperature coefficient: -0.4%/°C",
      ],
    },
    {
      title: "Battery Management System",
      details: [
        "Capacity: 20,000mAh Li-polymer",
        "Voltage: 3.7V nominal",
        "Energy: 74Wh",
        "Cycle life: 1000+ cycles",
        "Protection: Overcharge, overdischarge, short-circuit",
      ],
    },
    {
      title: "Charging Controller",
      details: [
        "Type: MPPT (Maximum Power Point Tracking)",
        "Efficiency: 98%",
        "Input voltage: 5-20V",
        "Output: 5V/2A, 9V/2A, 12V/1.5A",
        "Smart chip: Real-time monitoring",
      ],
    },
    {
      title: "Safety & Certifications",
      details: [
        "CE Mark: European Conformity",
        "FCC: Federal Communications Commission",
        "RoHS: Restriction of Hazardous Substances",
        "IP67: Dust and water resistant",
        "Temperature range: -10°C to 60°C",
      ],
    },
  ]

  return (
    <section id="technology" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Advanced technology powering sustainable energy
          </p>
        </div>

        {/* Architecture flow */}
        <div className="mb-16 bg-card border border-border rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
            {[
              { label: "Solar Panels", icon: "☀️" },
              { label: "Charge Controller", icon: "⚙️" },
              { label: "Battery", icon: "🔋" },
              { label: "Power Output", icon: "⚡" },
            ].map((item, idx) => (
              <div key={idx} className="flex-1">
                <div className="text-4xl mb-2">{item.icon}</div>
                <p className="font-semibold">{item.label}</p>
                {idx < 3 && <div className="hidden md:block absolute right-0 text-2xl text-primary/30">→</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Technical specifications accordion */}
        <div className="space-y-4">
          {specs.map((spec, idx) => (
            <Card
              key={idx}
              className="overflow-hidden cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => setExpandedSpec(expandedSpec === idx ? -1 : idx)}
            >
              <div className="p-6 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors">
                <h3 className="text-lg font-bold">{spec.title}</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedSpec === idx ? "rotate-180" : ""}`} />
              </div>
              {expandedSpec === idx && (
                <div className="px-6 pb-6 border-t border-border bg-muted/20">
                  <ul className="space-y-2">
                    {spec.details.map((detail, didx) => (
                      <li key={didx} className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span className="text-foreground/70">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

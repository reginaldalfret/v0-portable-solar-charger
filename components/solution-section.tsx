"use client"
/**
 * @fileoverview Proposed portable solar charger solution overview section.
 */

import { Battery, Zap, Wifi, Shield, Cloud, Lightbulb } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function SolutionSection() {
  const features = [
    {
      icon: Zap,
      title: "Solar Conversion",
      description: "23% efficiency mono-crystalline panels",
      detail: "High-efficiency solar technology",
    },
    {
      icon: Battery,
      title: "Fast Charging",
      description: "18W Power Delivery, iPhone in 1.5 hours",
      detail: "Quick charge technology",
    },
    {
      icon: Wifi,
      title: "Multi-Device",
      description: "3 USB + 1 USB-C + wireless charging",
      detail: "Universal compatibility",
    },
    {
      icon: Shield,
      title: "Smart Protection",
      description: "Overcharge, short-circuit, temperature monitoring",
      detail: "Advanced safety features",
    },
    {
      icon: Cloud,
      title: "Weather Resistant",
      description: "IP67 rating, works in rain and dust",
      detail: "All-weather durability",
    },
    {
      icon: Lightbulb,
      title: "Compact Design",
      description: "Foldable, 450g weight, fits in backpack",
      detail: "Portable and lightweight",
    },
  ]

  return (
    <section id="solution" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Introducing 6Volters Smart Solar Charger</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Revolutionary features designed for the modern world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-foreground/70 mb-3">{feature.description}</p>
                <p className="text-sm text-primary font-medium">{feature.detail}</p>
              </Card>
            )
          })}
        </div>

        {/* Comparison table */}
        <div className="mt-16 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-primary/20">
                <th className="text-left py-4 px-4 font-bold">Feature</th>
                <th className="text-center py-4 px-4 font-bold text-primary">6Volters</th>
                <th className="text-center py-4 px-4 font-bold text-foreground/50">Competitor A</th>
                <th className="text-center py-4 px-4 font-bold text-foreground/50">Competitor B</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Solar Efficiency", v6: "23%", a: "18%", b: "15%" },
                { feature: "Fast Charging", v6: "18W", a: "12W", b: "10W" },
                { feature: "Ports", v6: "5", a: "3", b: "2" },
                { feature: "Waterproof Rating", v6: "IP67", a: "IP54", b: "IP44" },
                { feature: "Weight", v6: "450g", a: "600g", b: "700g" },
                { feature: "Price", v6: "₹2,499", a: "₹3,499", b: "₹3,999" },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{row.feature}</td>
                  <td className="text-center py-3 px-4 text-primary font-bold">✓ {row.v6}</td>
                  <td className="text-center py-3 px-4 text-foreground/50">{row.a}</td>
                  <td className="text-center py-3 px-4 text-foreground/50">{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

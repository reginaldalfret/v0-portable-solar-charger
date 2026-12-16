"use client"
/**
 * @fileoverview Environmental and social impact metrics section.
 */

import { useState } from "react"
import { Users, Leaf, DollarSign, Briefcase } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function ImpactSection() {
  const [activeTab, setActiveTab] = useState("social")

  const impacts = {
    social: [
      { icon: Users, label: "Lives Impacted", value: "50,000+", description: "First year potential users" },
      { icon: Briefcase, label: "Jobs Created", value: "200+", description: "Manufacturing positions" },
    ],
    environmental: [
      { icon: Leaf, label: "CO2 Reduction", value: "500 tons", description: "Annually" },
      { icon: Leaf, label: "Energy Saved", value: "1.2M kWh", description: "Per year" },
    ],
    economic: [
      { icon: DollarSign, label: "Cost Savings", value: "₹3,000", description: "Per user annually" },
      { icon: DollarSign, label: "Market Size", value: "₹5,000 Cr", description: "Addressable market" },
    ],
  }

  const tabs = [
    { id: "social", label: "Social Impact" },
    { id: "environmental", label: "Environmental" },
    { id: "economic", label: "Economic" },
  ]

  return (
    <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Impact & Benefits</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Quantified benefits across social, environmental, and economic dimensions
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card border border-border hover:border-primary/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Impact cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {impacts[activeTab as keyof typeof impacts].map((impact, idx) => {
            const Icon = impact.icon
            return (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground/60 mb-1">{impact.label}</p>
                    <p className="text-4xl font-bold text-primary mb-2">{impact.value}</p>
                    <p className="text-foreground/70">{impact.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* SDG alignment */}
        <Card className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <h3 className="text-2xl font-bold mb-4">UN Sustainable Development Goals</h3>
          <p className="text-foreground/70 mb-6">
            6Volters directly aligns with SDG 7: Ensure access to affordable, reliable, sustainable and modern energy
            for all
          </p>
          <div className="flex flex-wrap gap-4">
            {["Clean Energy", "Poverty Reduction", "Climate Action", "Innovation"].map((goal) => (
              <div key={goal} className="px-4 py-2 bg-primary/20 rounded-full text-sm font-medium text-primary">
                {goal}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

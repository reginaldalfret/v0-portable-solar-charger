"use client"
/**
 * @fileoverview Problem statement section highlighting off-grid power challenges.
 */

import { Globe, AlertTriangle, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function ProblemSection() {
  const problems = [
    {
      icon: Globe,
      title: "Power Accessibility Crisis",
      description: "2.8 billion people lack reliable electricity access",
      stat: "2.8B",
    },
    {
      icon: AlertTriangle,
      title: "Environmental Impact",
      description: "Carbon emissions from traditional charging methods",
      stat: "1.2B",
    },
    {
      icon: Zap,
      title: "Emergency Preparedness",
      description: "Natural disasters and remote locations need solutions",
      stat: "500M",
    },
  ]

  return (
    <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">The Challenge We're Solving</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Billions face energy poverty while our planet suffers from carbon emissions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{problem.title}</h3>
                    <p className="text-foreground/70 mb-4">{problem.description}</p>
                    <div className="text-3xl font-bold text-primary">{problem.stat}</div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

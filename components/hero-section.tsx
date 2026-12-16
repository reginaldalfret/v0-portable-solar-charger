"use client"
/**
 * @fileoverview Hero banner introducing the portable solar charger product.
 */

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Zap } from "lucide-react"

export default function HeroSection() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Power Your Tomorrow, Today"
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, index + 1))
        setIndex(index + 1)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [index])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight mb-4">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  {displayText}
                </span>
                <span className="animate-pulse">_</span>
              </h1>
              <p className="text-xl text-foreground/70 text-balance">Portable. Sustainable. Unstoppable.</p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-primary">5000+</div>
                <div className="text-sm text-foreground/60">mAh Capacity</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-secondary">95%</div>
                <div className="text-sm text-foreground/60">Efficiency</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-accent">24hr</div>
                <div className="text-sm text-foreground/60">Battery Life</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-primary">IP67</div>
                <div className="text-sm text-foreground/60">Waterproof</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-shadow"
              >
                <Zap className="w-4 h-4 mr-2" />
                View Live Demo
              </Button>
              <Button size="lg" variant="outline">
                Download Specs
              </Button>
            </div>
          </div>

          {/* Right - Product showcase */}
          <div className="relative h-96 md:h-full flex items-center justify-center animate-slide-in-down">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-full blur-3xl" />

              {/* Product placeholder with animation */}
              <div className="relative w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl border-2 border-primary/30 flex items-center justify-center shadow-2xl hover:shadow-primary/50 transition-shadow duration-300">
                <div className="text-center">
                  <Zap className="w-24 h-24 text-primary mx-auto mb-4 animate-bounce-slow" />
                  <p className="text-lg font-semibold text-primary">6Volters</p>
                  <p className="text-sm text-foreground/60">Solar Charger</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <ArrowDown className="w-6 h-6 text-primary" />
        </div>
      </div>
    </section>
  )
}

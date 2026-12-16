"use client"
/**
 * @fileoverview Main landing page composing all portable solar charger showcase sections.
 */

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import ProblemSection from "@/components/problem-section"
import SolutionSection from "@/components/solution-section"
import TechnicalSection from "@/components/technical-section"
import DemoSection from "@/components/demo-section"
import ImpactSection from "@/components/impact-section"
import FeasibilitySection from "@/components/feasibility-section"
import TeamSection from "@/components/team-section"
import RoadmapSection from "@/components/roadmap-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      setScrollProgress(windowHeight > 0 ? (scrolled / windowHeight) * 100 : 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="relative">
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent z-50"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navigation />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <TechnicalSection />
      <DemoSection />
      <ImpactSection />
      <FeasibilitySection />
      <TeamSection />
      <RoadmapSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

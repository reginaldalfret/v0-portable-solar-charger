"use client"
/**
 * @fileoverview Project team members and roles section.
 */

import { Card } from "@/components/ui/card"
import { Github, Linkedin, Mail } from "lucide-react"

export default function TeamSection() {
  const team = [
    { name: "Divya dharshini V", role: "Bio Technology", expertise: "Bio Technology" },
    { name: "Tharika P", role: "Bio Technology", expertise: "Bio Technology" },
    { name: "Lokeshwaran V", role: "Bio Technology", expertise: "Bio Technology" },
    { name: "Chris anto R", role: "Bio Technology", expertise: "Bio Technology" },
    { name: "Sirivasan M", role: "Bio Technology", expertise: "Bio Technology" },
    { name: "Rakshitha S", role: "Bio Technology", expertise: "Bio Technology" },
  ]

  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Meet Team 6Volters</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Passionate innovators solving the energy crisis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, idx) => (
            <Card key={idx} className="p-6 hover:shadow-lg transition-shadow text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h3 className="text-lg font-bold mb-1">{member.name}</h3>
              <p className="text-primary font-semibold mb-2">{member.role}</p>
              <p className="text-sm text-foreground/70 mb-4">{member.expertise}</p>
              <div className="flex justify-center gap-3">
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Github className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

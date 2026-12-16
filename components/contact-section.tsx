"use client"
/**
 * @fileoverview Contact section component for inquiries and feedback.
 */

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">Join us in revolutionizing sustainable energy</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-6">
            <Card className="p-6 flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <p className="text-foreground/70">contact@6volters.com</p>
              </div>
            </Card>

            <Card className="p-6 flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Phone</h3>
                <p className="text-foreground/70">+91 (555) 123-4567</p>
              </div>
            </Card>

            <Card className="p-6 flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-primary/10 rounded-lg">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Location</h3>
                <p className="text-foreground/70">India</p>
              </div>
            </Card>

            {/* Newsletter */}
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
              <h3 className="font-bold mb-3">Stay Updated</h3>
              <p className="text-sm text-foreground/70 mb-4">Subscribe to our newsletter for updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-lg bg-background border border-border text-sm"
                />
                <Button size="sm" className="bg-primary">
                  Subscribe
                </Button>
              </div>
            </Card>
          </div>

          {/* Contact form */}
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                  rows={5}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-shadow"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </Card>
        </div>

        {/* Download resources */}
        <Card className="mt-12 p-8 bg-card border-primary/20">
          <h3 className="text-2xl font-bold mb-6">Download Resources</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: "Presentation", file: "presentation.pdf" },
              { title: "Technical Specs", file: "specs.pdf" },
              { title: "Brochure", file: "brochure.pdf" },
            ].map((resource, idx) => (
              <Button key={idx} variant="outline" className="justify-center bg-transparent">
                📄 {resource.title}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

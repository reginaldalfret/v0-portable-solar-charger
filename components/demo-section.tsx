"use client"
/**
 * @fileoverview Interactive demo section simulating solar charging performance.
 */

import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Card } from "@/components/ui/card"
import { Sun, Cloud, Zap } from "lucide-react"

export default function DemoSection() {
  const [sunlight, setSunlight] = useState(70)
  const [batteryLevel, setBatteryLevel] = useState(45)
  const [isCharging, setIsCharging] = useState(true)

  const chargingRate = (sunlight / 100) * 18 // Max 18W
  const timeToFull = batteryLevel < 100 ? Math.round((100 - batteryLevel) / (chargingRate / 2)) : 0

  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Live Demo Simulator</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Experience the 6Volters in action with real-time simulation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Controls */}
          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-8">Interactive Controls</h3>

            {/* Sunlight slider */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <label className="font-semibold flex items-center gap-2">
                  <Sun className="w-5 h-5 text-accent" />
                  Sunlight Intensity
                </label>
                <span className="text-2xl font-bold text-accent">{sunlight}%</span>
              </div>
              <Slider
                value={[sunlight]}
                onValueChange={(val) => setSunlight(val[0])}
                max={100}
                step={1}
                className="w-full"
              />
              <p className="text-sm text-foreground/60 mt-2">Charging rate: {chargingRate.toFixed(1)}W</p>
            </div>

            {/* Weather toggle */}
            <div className="mb-8 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Cloud className="w-5 h-5 text-secondary" />
                <span className="font-semibold">Weather Condition</span>
              </div>
              <div className="flex gap-2">
                {["Sunny", "Cloudy", "Rainy"].map((weather) => (
                  <button
                    key={weather}
                    onClick={() => setSunlight(weather === "Sunny" ? 100 : weather === "Cloudy" ? 50 : 20)}
                    className="px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-sm font-medium"
                  >
                    {weather}
                  </button>
                ))}
              </div>
            </div>

            {/* Device connection */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-primary" />
                <span className="font-semibold">Connected Device</span>
              </div>
              <div className="flex gap-2">
                {["iPhone", "iPad", "Laptop"].map((device) => (
                  <button
                    key={device}
                    className="px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-sm font-medium"
                  >
                    {device}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Live metrics */}
          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-8">Real-Time Metrics</h3>

            {/* Battery level */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <span className="font-semibold">Battery Level</span>
                <span className="text-2xl font-bold text-primary">{batteryLevel}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                  style={{ width: `${batteryLevel}%` }}
                />
              </div>
            </div>

            {/* Charging info */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Card className="p-4 bg-muted">
                <p className="text-sm text-foreground/60 mb-1">Charging Rate</p>
                <p className="text-2xl font-bold text-primary">{chargingRate.toFixed(1)}W</p>
              </Card>
              <Card className="p-4 bg-muted">
                <p className="text-sm text-foreground/60 mb-1">Time to Full</p>
                <p className="text-2xl font-bold text-secondary">{timeToFull}min</p>
              </Card>
            </div>

            {/* Status */}
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <span className="font-semibold text-primary">Status: Charging</span>
              </div>
              <p className="text-sm text-foreground/70">
                {sunlight > 50 ? "Optimal solar conditions" : "Suboptimal conditions - consider USB backup"}
              </p>
            </div>

            {/* Manual battery control */}
            <div className="mt-8 pt-8 border-t border-border">
              <label className="font-semibold block mb-3">Manual Battery Control</label>
              <Slider
                value={[batteryLevel]}
                onValueChange={(val) => setBatteryLevel(val[0])}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

"use client";

import Section from "./ui/Section";
import Card from "./ui/Card";
import { Radio, Brain, History, Gauge, Smartphone, BellRing } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Radio className="w-6 h-6" />,
      title: "Real-Time Monitoring",
      items: [
        "Live signal strength tracking",
        "Connection speed monitoring",
        "Intelligent health scoring",
        "Automatic updates every 30s"
      ],
      description: "Never wonder about your WiFi status again."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI-Powered Predictions",
      items: [
        "Hybrid ML.NET forecasting",
        "Signal degradation predictions",
        "Speed slowdown warnings",
        "Auto-trains on your data"
      ],
      description: "Stop reacting. Start preventing."
    },
    {
      icon: <History className="w-6 h-6" />,
      title: "Historical Analytics",
      items: [
        "ISP Performance Analysis",
        "Best Download Times",
        "Network Stability Metrics",
        "Speed degradation patterns"
      ],
      description: "Turn data into decisions."
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      title: "Speed Testing",
      items: [
        "Integrated Ookla Speedtest CLI",
        "Automated hourly tests",
        "Manual on-demand testing",
        "Complete latency analysis"
      ],
      description: "Know your real speeds."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Device Tracking",
      items: [
        "Automatic network scanning",
        "Vendor identification",
        "New device alerts",
        "Trust management"
      ],
      description: "See who's on your network."
    },
    {
      icon: <BellRing className="w-6 h-6" />,
      title: "Smart Alerts",
      items: [
        "Weak signal warnings",
        "5GHz upgrade tips",
        "Channel optimization",
        "Security recommendations"
      ],
      description: "Intelligent recommendations."
    }
  ];

  return (
    <Section id="features" className="bg-surface/30">
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Everything You Need to <br />
          <span className="text-primary text-glow">Master Your WiFi</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <Card key={i} delay={i * 0.05} className="group hover:-translate-y-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
            </div>

            <ul className="space-y-3 mb-6">
              {feature.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary/50" />
                  {item}
                </li>
              ))}
            </ul>
            
            <div className="pt-4 border-t border-white/5 text-sm font-medium text-gray-300">
              "{feature.description}"
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

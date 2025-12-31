"use client";

import Section from "./ui/Section";
import Card from "./ui/Card";
import { HelpCircle, AlertTriangle, Clock } from "lucide-react";

export default function Problem() {
  const problems = [
    {
      icon: <HelpCircle className="w-8 h-8 text-primary" />,
      title: "Why is my WiFi so slow?",
      description: "You pay for high-speed internet but your connection feels sluggish. Is it your router? Your ISP? Your neighbors? You have no idea."
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-yellow-500" />,
      title: "Is my ISP throttling me?",
      description: "Netflix buffers during peak hours. Downloads crawl at night. You suspect throttling but have zero proof to back it up."
    },
    {
      icon: <Clock className="w-8 h-8 text-secondary" />,
      title: "When should I download this?",
      description: "That 50GB game update. Should you start it now or wait? You're flying blind, hoping for the best."
    }
  ];

  return (
    <Section className="bg-surface/30">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Sound Familiar?</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          We've all been there. The invisible frustration of bad internet.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {problems.map((problem, i) => (
          <Card key={i} delay={i * 0.1} className="h-full">
            <div className="mb-4 p-3 bg-white/5 rounded-lg w-fit border border-white/10">
              {problem.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">{problem.title}</h3>
            <p className="text-gray-400 leading-relaxed">
              {problem.description}
            </p>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12 bg-gradient-to-r from-transparent via-primary/10 to-transparent py-4">
        <p className="text-xl font-medium text-primary-glow animate-pulse">
          You deserve answers, not guesswork.
        </p>
      </div>
    </Section>
  );
}

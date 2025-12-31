"use client";

import Section from "./ui/Section";
import { Download, Rocket, TrendingUp, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Download className="w-8 h-8" />,
      title: "Download",
      description: "Get the single 225MB executable file. No installer, no account, no complexity."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Launch",
      description: "Double-click to run. That's it. The app starts monitoring immediately."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Insights",
      description: "View real-time data instantly. Analytics and predictions improve as data accumulates."
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Optimize",
      description: "Follow smart recommendations to improve your WiFi performance permanently."
    }
  ];

  return (
    <Section id="how-it-works" className="bg-background">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-4">
          Simple Setup. <span className="text-secondary">Powerful Insights.</span>
        </h2>
        <p className="text-xl text-gray-400">In Under 60 Seconds.</p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block" />

        <div className="grid md:grid-cols-4 gap-8 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center group"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-surface border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:border-primary/50 group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <div className="text-gray-400 group-hover:text-primary transition-colors">
                  {step.icon}
                </div>
                
                {/* Step Number Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold border border-white/20">
                  {i + 1}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

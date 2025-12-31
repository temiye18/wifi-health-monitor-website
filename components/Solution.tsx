"use client";

import Section from "./ui/Section";
import { Eye, Zap, Activity, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export default function Solution() {
  const solutions = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "See Everything",
      description: "Real-time monitoring of signal strength, connection speeds, and network health. Know exactly what's happening on your WiFi, 24/7."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Predict Problems",
      description: "AI-powered forecasting alerts you to signal drops and speed slowdowns BEFORE they ruin your video call or game session."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Catch Throttling",
      description: "Historical analytics detect ISP throttling patterns and show you proof with actual data—not just hunches."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Find Peak Times",
      description: "Discover the best (and worst) hours for downloads based on your actual network data, not generic advice."
    }
  ];

  return (
    <Section className="bg-background">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Meet Your WiFi's <br />
            <span className="text-secondary text-glow-green">Personal Health Monitor</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            WiFi Health Monitor gives you complete visibility into your network's performance—no technical expertise required.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {solutions.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center gap-3 font-bold text-white">
                  <span className="p-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/20">
                    {item.icon}
                  </span>
                  {item.title}
                </div>
                <p className="text-sm text-gray-400 pl-12">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 bg-secondary/20 blur-[100px] rounded-full mix-blend-screen" />
          <motion.div 
             whileHover={{ scale: 1.02 }}
             className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl box-glow"
          >
            <img src="/analytics1.png" alt="Analytics Interface" className="w-full h-auto" />
            
            {/* Overlay UI element */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest">AI Confidence</div>
                  <div className="text-2xl font-bold text-white">94.8%</div>
                </div>
                <div className="h-10 w-32 bg-secondary/10 rounded flex items-center px-2 border border-secondary/30">
                  <div className="h-1 bg-secondary w-full rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

"use client";

import { useState } from "react";
import Section from "./ui/Section";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, BarChart2, Zap } from "lucide-react";

export default function Screenshots() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: "overview",
      label: "Overview Dashboard",
      icon: <Activity className="w-4 h-4" />,
      image: "/overview.png",
      desc: "Real-time health scoring and signal tracking."
    },
    {
      id: "analytics",
      label: "Historical Analytics",
      icon: <BarChart2 className="w-4 h-4" />,
      image: "/analytics1.png",
      desc: "Deep dive into ISP performance and throttling."
    },
    {
      id: "predictions",
      label: "AI Predictions",
      icon: <Zap className="w-4 h-4" />,
      image: "/prediction_1.png",
      desc: "Future forecasting of network stability."
    }
  ];

  return (
    <Section id="screenshots" className="bg-background">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">See It In Action</h2>
        <p className="text-gray-400">Simple interface. Deep insights.</p>
      </div>

      <div className="flex flex-col items-center">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 p-1 bg-white/5 rounded-full border border-white/10">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(index)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === index 
                  ? "bg-primary text-white shadow-lg shadow-primary/25" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Image Display */}
        <div className="w-full max-w-5xl aspect-[16/10] relative rounded-xl border border-white/10 bg-surface shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-0" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-2 z-10 rounded-lg overflow-hidden border border-white/5"
            >
              <img 
                src={tabs[activeTab].image} 
                alt={tabs[activeTab].label} 
                className="w-full h-full object-cover object-top"
              />
              
              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-20">
                 <p className="text-lg font-medium text-white">{tabs[activeTab].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

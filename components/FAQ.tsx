"use client";

import { useState } from "react";
import Section from "./ui/Section";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      q: "Does this slow down my internet?",
      a: "No. WiFi monitoring is completely passive—it just reads existing metrics. Speed tests only run when you trigger them (manually or hourly auto-tests)."
    },
    {
      q: "Do I need to install .NET?",
      a: "Nope! The app is self-contained with the entire .NET runtime bundled in. Just download and run—no additional installations required."
    },
    {
      q: "Is my data private?",
      a: "100% yes. All data stays on your local machine in a SQLite database. No cloud uploads, no telemetry, no tracking whatsoever."
    },
    {
      q: "How accurate are the predictions?",
      a: "Statistical mode: 30-75% accuracy. ML.NET mode: 60-85% accuracy. Accuracy depends on your network's consistency. More predictable networks = higher accuracy."
    },
    {
      q: "Will this work on Mac or Linux?",
      a: "Currently Windows-only (uses Windows-specific APIs like netsh and wmic). Mac/Linux versions may come in the future if there's demand."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Questions? Answered.</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`rounded-lg border transition-all duration-300 overflow-hidden ${
                openIndex === i ? "bg-surface border-primary/50 box-glow" : "bg-surface/50 border-white/10 hover:border-white/30"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-bold transition-colors ${openIndex === i ? "text-primary" : "text-white"}`}>
                  {faq.q}
                </span>
                {openIndex === i ? <Minus className="w-5 h-5 text-primary" /> : <Plus className="w-5 h-5 text-gray-400" />}
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

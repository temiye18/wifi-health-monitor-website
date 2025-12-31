"use client";

import { motion } from "framer-motion";
import Section from "./ui/Section";
import { Activity, Zap, Wifi } from "lucide-react";
import Image from "next/image";

export default function SpeedTestSection() {
  return (
    <Section className="bg-surface relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-secondary mb-4">
              <Activity className="w-5 h-5 animate-pulse" />
              <span className="font-mono text-sm tracking-wider uppercase">High-Precision Analysis</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              See the <span className="text-glow text-primary">Unseen</span> Speed
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Standard speed tests often miss the micro-fluctuations that cause lag. Our enterprise-grade engine samples your connection 100x more frequently to catch ISP throttling and packet loss in real-time.
            </p>

            <div className="space-y-6">
              {[
                { icon: Zap, title: "Latency Tracking", desc: "Monitor ping stability to the millisecond." },
                { icon: Wifi, title: "Signal Strength", desc: "Correlate speed drops with signal noise." },
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary h-fit">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black/50 backdrop-blur-sm group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
              
              <Image 
                src="/speedtest.png" 
                alt="WiFi Health Monitor Speed Test Interface" 
                width={800} 
                height={600} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-[1.02]"
              />
              
              {/* Scanline Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-2xl -z-10 rounded-full" />
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/30 blur-3xl rounded-full animate-pulse-slow" />
          </motion.div>

        </div>
      </div>
    </Section>
  );
}

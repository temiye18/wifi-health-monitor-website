"use client";

import { motion } from "framer-motion";
import { Download, Github, ArrowRight, ShieldCheck, Zap, Activity } from "lucide-react";
import Button from "./ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background/Grid Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Glow Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none mix-blend-screen animate-pulse-slow" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary-glow font-medium mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            v2.0.0 Live Release
          </motion.div>
          
          <motion.h1 
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight"
          >
            <motion.span 
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
            >
              {"Stop Guessing.".split("").map((char, index) => (
                <motion.span key={index} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                  {char}
                </motion.span>
              ))}
            </motion.span> <br />
            
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary-glow to-primary text-glow"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 1.5 } // Delay start of second line
                }
              }}
            >
              {"Start Knowing.".split("").map((char, index) => (
                 <motion.span key={index} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                  {char}
                </motion.span>
              ))}
              <motion.span
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { duration: 0.5, repeat: Infinity, repeatType: "reverse" } }
                }}
                className="inline-block w-1.5 h-12 ml-1 bg-primary align-middle"
              />
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            Transforms network chaos into crystal-clear insights. Real-time monitoring, AI-powered predictions, and ISP throttling detection—all in one powerful app.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <Button size="lg" icon={<Download className="w-5 h-5" />} onClick={() => window.open('https://github.com/temiye18/wifi-health-monitor-website/releases/tag/v2.0.0', '_blank')}>
              Download for Windows
            </Button>
            <Button size="lg" variant="secondary" icon={<Github className="w-5 h-5" />} onClick={() => window.open('https://github.com/temiye18/wifi-health-monitor', '_blank')}>
              View Source
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 pt-4"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-secondary" />
              <span>Privacy-First</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>No Install</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              <span>100% Free</span>
            </div>
          </motion.div>
        </div>
        
        {/* Visual Content (App Preview) */}
        <motion.div
           initial={{ opacity: 0, x: 50, rotateY: -10 }}
           animate={{ opacity: 1, x: 0, rotateY: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="relative hidden lg:block perspective-1000"
        >
          <div className="relative rounded-xl border border-white/10 bg-surface/80 backdrop-blur-md shadow-2xl p-2 transform rotate-y-12 hover:rotate-y-0 transition-all duration-700 ease-out group">
             {/* Fake Window Header */}
             <div className="h-8 bg-black/40 rounded-t-lg flex items-center px-4 gap-2 mb-2">
               <div className="w-3 h-3 rounded-full bg-red-500/50" />
               <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
               <div className="w-3 h-3 rounded-full bg-green-500/50" />
             </div>
             {/* Screenshot Placeholder */}
             <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-black/50 border border-white/5 group-hover:border-primary/30 transition-colors">
               <img src="/overview.png" alt="App Screenshot" className="w-full h-full object-cover" />
               
               {/* Overlay Gradients */}
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
               
               {/* Floating Elements on top of screenshot */}
               <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-6 left-6 p-4 rounded-lg bg-surface/90 border border-secondary/30 backdrop-blur-md shadow-lg"
               >
                 <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <div>
                     <div className="text-xs text-gray-400">Status</div>
                     <div className="text-sm font-bold text-green-400">Excellent (98%)</div>
                   </div>
                 </div>
               </motion.div>

                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute top-10 right-6 p-4 rounded-lg bg-surface/90 border border-primary/30 backdrop-blur-md shadow-lg max-w-[180px]"
               >
                 <div className="flex items-start gap-3">
                   <Activity className="w-5 h-5 text-primary mt-1" />
                   <div>
                     <div className="text-xs text-gray-400">Prediction</div>
                     <div className="text-xs font-medium text-white">Signal stable for next 30m</div>
                   </div>
                 </div>
               </motion.div>

             </div>
          </div>
          
          {/* Decorative Elements behind */}
          <div className="absolute -z-10 top-10 -right-10 w-full h-full border border-primary/20 rounded-xl" />
          <div className="absolute -z-20 top-20 -right-20 w-full h-full border border-secondary/20 rounded-xl" />
        </motion.div>

      </div>
    </section>
  );
}

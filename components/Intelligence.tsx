"use client";

import Section from "./ui/Section";
import Card from "./ui/Card";
import { BrainCircuit, LineChart, Sparkles } from "lucide-react";

export default function Intelligence() {
  return (
    <Section className="bg-surface/30">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="grid gap-6">
            <Card className="border-l-4 border-l-primary/50">
              <div className="flex items-center gap-3 mb-2">
                <LineChart className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Phase 1: Statistical Analysis</h3>
              </div>
              <p className="text-sm text-gray-400">Week 1 • Accuracy: 30-75%</p>
              <p className="mt-2 text-sm text-gray-300">
                Starts working immediately using linear regression and pattern detection. You get value from day one.
              </p>
            </Card>

            <Card className="border-l-4 border-l-secondary/50">
              <div className="flex items-center gap-3 mb-2">
                <BrainCircuit className="w-5 h-5 text-secondary" />
                <h3 className="font-bold">Phase 2: Machine Learning</h3>
              </div>
              <p className="text-sm text-gray-400">After 500 Data Points • Accuracy: 60-85%</p>
              <p className="mt-2 text-sm text-gray-300">
                Uses ML.NET 5.0 and SSA algorithms to learn YOUR network's unique patterns. Detects signal degradation 6 minutes in advance.
              </p>
            </Card>
            
            <div className="p-4 rounded-lg bg-pink-500/5 border border-pink-500/20">
               <div className="flex items-start gap-3">
                 <Sparkles className="w-5 h-5 text-pink-500 mt-1" />
                 <div>
                   <div className="font-bold text-pink-400 mb-1">Real Prediction Example</div>
                   <div className="text-sm italic text-gray-400">
                     "Signal degradation predicted. Currently 72%, will reach 48% in 6 minutes due to network congestion patterns."
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
        
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl font-bold mb-6">
            Not Just Monitoring. <br />
            <span className="text-primary text-glow">Predicting.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Our hybrid AI engine doesn't just tell you what's happening—it tells you what's <strong className="text-white">ABOUT to happen.</strong>
          </p>
          
          <div className="relative h-64 w-full bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
             {/* Abstract Visualization of AI */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_70%)]" />
             <div className="text-center relative z-10">
               <BrainCircuit className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
               <div className="text-sm font-mono text-primary-glow">Processing Neural Networks...</div>
               <div className="flex gap-1 justify-center mt-2">
                 <div className="w-1 h-4 bg-primary/50 animate-[height_1s_ease-in-out_infinite]" />
                 <div className="w-1 h-6 bg-primary/70 animate-[height_1s_ease-in-out_infinite_0.1s]" />
                 <div className="w-1 h-3 bg-primary/40 animate-[height_1s_ease-in-out_infinite_0.2s]" />
                 <div className="w-1 h-8 bg-primary animate-[height_1s_ease-in-out_infinite_0.3s]" />
                 <div className="w-1 h-5 bg-primary/60 animate-[height_1s_ease-in-out_infinite_0.4s]" />
               </div>
             </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

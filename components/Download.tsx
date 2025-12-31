"use client";

import Section from "./ui/Section";
import Button from "./ui/Button";
import { Download as DownloadIcon, Terminal, Github, FileText } from "lucide-react";

export default function Download() {
  return (
    <Section id="download" className="bg-surface/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Ready to Master Your WiFi?</h2>
          <p className="text-gray-400">Download WiFi Health Monitor now and get instant visibility into your network.</p>
        </div>

        <div className="relative rounded-xl overflow-hidden bg-[#1e1e1e] border border-white/10 shadow-2xl font-mono text-sm">
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-black/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="text-gray-400 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span>bash — 80x24</span>
            </div>
            <div className="w-16" /> {/* Spacer */}
          </div>

          {/* Terminal Body */}
          <div className="p-6 md:p-10 space-y-6">
            <div className="text-green-400">
              $ ./WiFiHealthMonitor --version<br />
              <span className="text-white">WiFi Health Monitor v2.0.0 (Production Ready)</span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 py-4">
               <div>
                  <div className="text-gray-500 mb-2">Package Details:</div>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>OS:</span> <span className="text-primary">Windows 10/11 (64-bit)</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>Size:</span> <span>225 MB</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>Released:</span> <span>December 2025</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-1"><span>License:</span> <span>MIT Open Source</span></li>
                  </ul>
               </div>
               
               <div className="flex flex-col gap-4 justify-center">
                  <Button size="lg" className="w-full justify-center" icon={<DownloadIcon className="w-5 h-5" />} onClick={() => window.open('https://github.com/temiye18/wifi-health-monitor-website/releases/tag/v2.0.0', '_blank')}>
                     Download .zip
                  </Button>
                  <div className="flex gap-3">
                     <Button variant="outline" size="sm" className="flex-1 justify-center" icon={<FileText className="w-4 h-4" />} onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth'})}>
                       Guide
                     </Button>
                     <Button variant="outline" size="sm" className="flex-1 justify-center" icon={<Github className="w-4 h-4" />} onClick={() => window.open('https://github.com/temiye18/wifi-health-monitor', '_blank')}>
                       Source
                     </Button>
                  </div>
               </div>
            </div>

            <div className="text-gray-500 pt-4 border-t border-white/10 text-xs">
              <span className="text-blue-400">root@user:~$</span> echo "Hash verification successful. Ready to install."
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-400">
          <p>Requirements: Windows 10/11 (64-bit) • WiFi Adapter • No .NET Runtime needed</p>
        </div>
      </div>
    </Section>
  );
}

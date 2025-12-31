"use client";

import { Wifi, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">
                  <Wifi className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">WiFiHealthMonitor</span>
             </div>
             <p className="text-gray-500 text-sm leading-relaxed">
               Open source dashboard for monitoring and analyzing your WiFi network performance with privacy-first AI.
             </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-white">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-primary cursor-pointer transition-colors">Features</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Download</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Screenshots</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Documentation</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-white">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-primary cursor-pointer transition-colors">Installation Guide</li>
              <li className="hover:text-primary cursor-pointer transition-colors">FAQ</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Troubleshooting</li>
              <li className="hover:text-primary cursor-pointer transition-colors">API Documentation</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Terms of Use</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Open Source License</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600">
            © 2025 WiFi Health Monitor | MIT License
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/temiye18/wifi-health-monitor" target="_blank" className="text-gray-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

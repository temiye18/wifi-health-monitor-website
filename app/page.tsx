import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Features from "@/components/Features";
import Intelligence from "@/components/Intelligence";
import Screenshots from "@/components/Screenshots";
import HowItWorks from "@/components/HowItWorks";
import Download from "@/components/Download";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SpeedTestSection from "@/components/SpeedTestSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <div className="flex flex-col gap-0">
        <Hero />
        <Problem />
        <Solution />
        <Intelligence />
        <SpeedTestSection />
        <Features />
        <Screenshots />
        <HowItWorks />
        <Download />
        <FAQ />
      </div>
      
      <Footer />
    </main>
  );
}

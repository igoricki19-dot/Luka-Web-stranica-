import { useState } from "react";
import { motion } from "motion/react";
import { Sun, Moon, ArrowDown } from "lucide-react";
import Navbar from "./components/Navbar";
import Manifesto from "./components/Manifesto";
import Services from "./components/Services";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import Tariffs from "./components/Tariffs";
import Playground from "./components/Playground";
import Footer from "./components/Footer";

export default function App() {
  const [isDayMode, setIsDayMode] = useState(false);

  return (
    <main 
      id="nike-app-container" 
      className={`relative w-full min-h-screen overflow-x-hidden flex flex-col scroll-smooth transition-colors duration-700 ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900" : "bg-black text-white"
      }`}
    >
      {/* SECTION 1: Fullscreen High-Fidelity Hero */}
      <div className="relative w-full h-[100dvh] flex flex-col justify-end overflow-hidden">
        
        {/* High-Fidelity Background Images (Cross-fading for ultra-smooth transitions) */}
        <div id="hero-background-media" className="absolute inset-0 z-0 select-none pointer-events-none">
          
          {/* Night Theme Image */}
          <div 
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isDayMode ? "opacity-0" : "opacity-100"
            }`}
          >
            <img 
              src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_3BDkzdrHuRj5AKUYeGC70V7jxrR%2Fhf_20260614_220317_80b8ba09-d073-47f1-880f-4deadef8e8be.png&w=1920&q=85" 
              alt="LinkFlow Premium Footwear Night" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Atmospheric dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
          </div>

          {/* Day Theme Image */}
          <div 
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isDayMode ? "opacity-100" : "opacity-0"
            }`}
          >
            <img 
              src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_3BDkzdrHuRj5AKUYeGC70V7jxrR%2Fhf_20260614_213906_12c72b75-5b47-4e46-a61c-f17e73e9dd2c.png&w=1920&q=85" 
              alt="LinkFlow Premium Footwear Day" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Atmospheric light gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-200/40 via-transparent to-white/10" />
          </div>

        </div>

        {/* Premium Integrated Navigation Bar */}
        <Navbar isDayMode={isDayMode} />

        {/* Main presentation area with bottom-aligned center hero typography */}
        <div 
          id="development-stage" 
          className="flex-1 flex flex-col justify-end items-center px-6 pb-[3.5vh] md:pb-[4vh] relative select-none z-10"
        >
          {/* Subtle geometric line layout background detail for modern canvas feel */}
          <div className="absolute inset-x-8 top-4 bottom-20 border border-white/[0.015] pointer-events-none flex items-center justify-center">
            <div className={`w-[1px] h-full bg-gradient-to-b from-transparent to-transparent ${isDayMode ? "via-black/[0.015]" : "via-white/[0.02]"}`} />
            <div className={`h-[1px] w-full absolute bg-gradient-to-r from-transparent to-transparent ${isDayMode ? "via-black/[0.015]" : "via-white/[0.02]"}`} />
          </div>

          {/* High-fidelity elegant typography centered as per the design layout */}
          <div className="text-center max-w-[950px] z-10 flex flex-col items-center">
            <h2 className={`text-[14px] sm:text-[18px] md:text-[24px] lg:text-[30px] leading-[1.2] tracking-tight font-normal transition-colors duration-500 ${isDayMode ? "text-neutral-900" : "text-white"}`}>
              <span className="font-sans font-medium block animate-fade-in">Pure Aesthetics For</span>
              <span className="font-sans font-medium">
                Next-Generation Products. <span className={`font-serif italic font-normal transition-colors duration-500 ${isDayMode ? "text-neutral-800" : "text-white"}`}>We Craft</span>
              </span>
              <span className="font-serif italic font-normal block pt-1.5 leading-[1.15]">
                The Ultimate Visual Systems For AI Vanguard,
              </span>
              <span className="font-serif italic font-normal block leading-[1.15]">
                Neural Interfaces, and Autonomous Style.
              </span>
            </h2>

            {/* High-fidelity custom Glassmorphic Slider Toggle (directly below typography) */}
            <div 
              id="theme-control-dock" 
              className="mt-6 md:mt-7 z-50 flex items-center"
            >
              <div
                className={`h-[48px] w-[110px] rounded-full p-[4px] flex items-center relative select-none border transition-colors duration-300 ${
                  isDayMode 
                    ? "bg-white/20 border-black/10 shadow-[0_8px_32px_rgba(0,0,0,0.04),inset_0_1px_2px_rgba(255,255,255,0.6)]" 
                    : "bg-white/[0.04] border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.1)]"
                }`}
                style={{ 
                  backdropFilter: "blur(20px)", 
                  WebkitBackdropFilter: "blur(20px)" 
                }}
              >
                {/* Sliding glass capsule highlighter background for active option */}
                <motion.div
                  className="w-[48px] h-[38px] rounded-full absolute shadow-[0_2px_8px_rgba(0,0,0,0.15)] pointer-events-none"
                  animate={{ x: isDayMode ? 0 : 50 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  style={{
                    background: isDayMode 
                      ? "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95) 0%, rgba(225,227,230,0.85) 75%, rgba(200,202,205,0.6) 100%)" 
                      : "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 80%)",
                    border: isDayMode ? "1px solid rgba(255,255,255,0.9)" : "1px solid rgba(255,255,255,0.15)",
                    boxShadow: isDayMode 
                      ? "inset 0 1px 2px rgba(255,255,255,0.8), 0 4px 10px rgba(0,0,0,0.08)" 
                      : "inset 0 1px 2px rgba(255,255,255,0.2), 0 4px 10px rgba(0,0,0,0.3)"
                  }}
                />

                {/* Day Mode Button Option (Sun Icon) */}
                <button
                  onClick={() => setIsDayMode(true)}
                  className="w-[48px] h-full flex items-center justify-center relative z-10 cursor-pointer focus:outline-none"
                  aria-label="Switch to Day Mode"
                >
                  <Sun 
                    className={`w-[18px] h-[18px] transition-colors transition-transform duration-250 ${
                      isDayMode 
                        ? "text-neutral-800 drop-shadow-sm fill-current scale-110" 
                        : "text-white/40 hover:text-white"
                    }`} 
                  />
                </button>

                {/* Night Mode Button Option (Moon Icon) */}
                <button
                  onClick={() => setIsDayMode(false)}
                  className="w-[48px] h-full flex items-center justify-center relative z-10 cursor-pointer focus:outline-none"
                  aria-label="Switch to Night Mode"
                >
                  <Moon 
                    className={`w-[16px] h-[16px] transition-colors transition-transform duration-250 ${
                      !isDayMode 
                        ? "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] fill-current scale-110" 
                        : "text-black/40 hover:text-black"
                    }`} 
                  />
                </button>
              </div>
            </div>

            {/* Premium scroll indicators */}
            <div className="mt-8 flex flex-col items-center gap-1 opacity-40 animate-pulse">
              <span className="font-mono text-[9px] uppercase tracking-widest">Scroll to synthesize</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </div>

          </div>
        </div>

      </div>

      {/* SECTION 2: Manifesto / Purpose */}
      <Manifesto isDayMode={isDayMode} />

      {/* SECTION 3: Custom Design Capabilities */}
      <Services isDayMode={isDayMode} />

      {/* SECTION 4: Interactive Work Pipeline */}
      <Process isDayMode={isDayMode} />

      {/* SECTION 5: Selected Neural Designs Grid */}
      <Portfolio isDayMode={isDayMode} />

      {/* SECTION 6: Tariffs / Subscription Models */}
      <Tariffs isDayMode={isDayMode} />

      {/* SECTION 7: Live Design Playground Dashboard */}
      <Playground isDayMode={isDayMode} />

      {/* SECTION 8: Footer & Live Briefing Form */}
      <Footer isDayMode={isDayMode} />

    </main>
  );
}

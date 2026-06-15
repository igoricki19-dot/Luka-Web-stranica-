import { motion } from "motion/react";

interface ManifestoProps {
  isDayMode: boolean;
}

export default function Manifesto({ isDayMode }: ManifestoProps) {
  const points = [
    {
      number: "01",
      title: "Synthesize Emotion",
      description: "We don't look for patterns; we map neural aesthetics to user sentiment, designing custom dynamic brand systems in minutes that take traditional agencies full quarters."
    },
    {
      number: "02",
      title: "Algorithmic Precision",
      description: "Every canvas vector, interactive curve, and typographic choice is aligned using geometric logic inspired by organic form-factor structures."
    },
    {
      number: "03",
      title: "Limitless Scalability",
      description: "Build layouts that automatically morph and responsive environments that actively recalibrate styles depending on current context, screen size, and device."
    }
  ];

  return (
    <section 
      id="purpose" 
      className={`relative w-full py-28 px-6 md:px-16 transition-colors duration-700 overflow-hidden ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900 border-t border-black/5" : "bg-black text-white border-t border-white/5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Large Manifest Heading */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            <span className={`font-sans text-xs uppercase tracking-widest font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
              [ SECTION 02 // MANIFESTO ]
            </span>
            <h2 className={`font-serif italic text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
              Redefining <br className="hidden md:inline" />
              the <span className="font-sans font-medium not-italic">Art of Digital Genesis</span>.
            </h2>
            <p className={`font-sans text-[15px] sm:text-[17px] mt-8 leading-relaxed max-w-md ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>
              We are a team of computational artists, neural researchers, and interactive builders. Under the banner of <strong>LinkFlow™</strong>, we design next-generation products that balance raw machine logic with bespoke human art.
            </p>
          </div>

          {/* Interactive Stat / Quote Panel */}
          <div className="mt-12 lg:mt-24">
            <div className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 ${
              isDayMode 
                ? "bg-white/40 border-black/5 shadow-[0_8px_32px_rgba(0,0,0,0.02)]" 
                : "bg-white/[0.02] border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            }`}
              style={{ backdropFilter: "blur(16px)" }}
            >
              <div className="text-3xl font-bold font-sans tracking-tight">
                99.4<span className="text-sm font-normal text-sky-500 uppercase ml-1">% accuracy</span>
              </div>
              <p className={`font-sans text-xs mt-2 ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                In computational sentiment alignment. We deliver designs that don't just solve problems, they capture cultures.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Key Pillars / Staggered list & Generative CSS Graphic */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          
          {/* Aesthetic Computational Visualizer */}
          <div className={`relative h-[220px] rounded-3xl overflow-hidden border flex items-center justify-center transition-all duration-300 ${
            isDayMode 
              ? "bg-white/45 border-black/10 shadow-sm" 
              : "bg-white/[0.02] border-white/5 shadow-[rgba(0,0,0,0.5)_0px_8px_32px]"
          }`}
            style={{ backdropFilter: "blur(20px)" }}
          >
            {/* Visualizer Art Grid */}
            <div className="absolute inset-0 opacity-10 flex flex-wrap gap-4 p-4 pointer-events-none">
              {Array.from({ length: 48 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-10 h-10 rounded-lg transition-colors duration-1000 ${
                    isDayMode ? "bg-black" : "bg-white"
                  }`} 
                  style={{ animationDelay: `${i * 40}ms` }}
                />
              ))}
            </div>

            {/* Pulsing Mathematical Orb Layout */}
            <div className="relative flex items-center justify-center">
              <motion.div 
                className="absolute w-24 h-24 rounded-full filter blur-xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.15, 0.4, 0.15]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle, rgba(14,165,233,0.6) 0%, rgba(99,102,241,0.2) 70%)"
                }}
              />
              <motion.div 
                className="absolute w-16 h-16 rounded-full filter blur-md"
                animate={{
                  scale: [1.3, 1, 1.3],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  background: "radial-gradient(circle, rgba(236,72,153,0.5) 0%, rgba(139,92,246,0.1) 70%)"
                }}
              />
              <div className={`z-10 font-mono text-[11px] tracking-wider uppercase px-4 py-2 border rounded-full ${
                isDayMode ? "border-black/10 bg-white/70 text-black" : "border-white/10 bg-black/60 text-white"
              }`}>
                SYSTEM_PULSE: AUTONOMOUS
              </div>
            </div>
          </div>

          {/* Pillars Staggered Grid */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            {points.map((pt, idx) => (
              <div 
                key={idx} 
                className={`group flex gap-6 p-6 rounded-3xl border transition-all duration-300 ${
                  isDayMode 
                    ? "bg-white/20 border-black/5 hover:border-black/10 hover:bg-white/40" 
                    : "bg-white/[0.01] border-white/5 hover:border-white/10 hover:bg-white/[0.03]"
                }`}
              >
                <div className={`font-mono text-sm font-semibold tracking-widest ${isDayMode ? "text-neutral-400 group-hover:text-black" : "text-white/40 group-hover:text-white"}`}>
                  ({pt.number})
                </div>
                <div>
                  <h3 className={`font-sans font-semibold text-lg transition-colors duration-200 ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
                    {pt.title}
                  </h3>
                  <p className={`font-sans text-sm mt-2 leading-relaxed transition-colors duration-200 ${isDayMode ? "text-neutral-500" : "text-white/50"}`}>
                    {pt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

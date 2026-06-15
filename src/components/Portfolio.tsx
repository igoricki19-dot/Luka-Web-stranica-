import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Filter } from "lucide-react";

interface PortfolioProps {
  isDayMode: boolean;
}

export default function Portfolio({ isDayMode }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Interfaces", "Identity", "Spatial"];

  const projects = [
    {
      title: "SynthAura Workspace",
      category: "Interfaces",
      desc: "Dynamic web canvas engineered for heavy computational data, automatically aligning contrast curves on-the-fly.",
      image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_3BDkzdrHuRj5AKUYeGC70V7jxrR%2Fhf_20260614_213906_12c72b75-5b47-4e46-a61c-f17e73e9dd2c.png&w=640&q=80",
      stats: { l: "Contrast Ratio", r: "21:1 Dynamic Accessibility" }
    },
    {
      title: "Chronos Celestial UI",
      category: "Interfaces",
      desc: "Custom high-contrast mobile layout matching solar coordinates and real-time cosmic trajectories.",
      image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_3BDkzdrHuRj5AKUYeGC70V7jxrR%2Fhf_20260614_220317_80b8ba09-d073-47f1-880f-4deadef8e8be.png&w=640&q=80",
      stats: { l: "Render Rate", r: "120 FPS Native Physics" }
    },
    {
      title: "Aeon Quantum Identity",
      category: "Identity",
      desc: "Autonomous vector brand identity created for deep-space hardware developers using procedural cell curves.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=640&q=80",
      stats: { l: "SVG Nodes", r: "Mathematically Perfect Nodes" }
    },
    {
      title: "FluidSpace Composition",
      category: "Spatial",
      desc: "3D layout model auto-generating physical boundaries in virtual environments from structural sound waves.",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=640&q=80",
      stats: { l: "Grid Balance", r: "Gold Ratio Spiral System" }
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section 
      id="portfolio" 
      className={`relative w-full py-28 px-6 md:px-16 transition-colors duration-700 ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900" : "bg-black text-white"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className={`font-sans text-xs uppercase tracking-widest font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
              [ SECTION 05 // VISUAL PORTFOLIO ]
            </span>
            <h2 className={`font-serif italic text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
              Selected <span className="font-sans font-medium not-italic">Neural Designs</span>.
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none">
            <div className={`flex items-center gap-1 border p-1 rounded-full ${
              isDayMode ? "bg-black/5 border-black/5" : "bg-white/5 border-white/5"
            }`}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
                    activeFilter === cat
                      ? isDayMode
                        ? "bg-white text-black font-semibold shadow-sm"
                        : "bg-white/10 text-white font-semibold"
                      : isDayMode
                        ? "text-neutral-500 hover:text-black"
                        : "text-white/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Project Grid with AnimatePresence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                key={proj.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`group rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                  isDayMode 
                    ? "bg-white/40 border-black/10 shadow-sm" 
                    : "bg-white/[0.01] border-white/5 shadow-black/30"
                }`}
              >
                
                {/* Visual Card Media with Hover Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-inherit">
                  <div className="absolute inset-0 bg-neutral-900/10 z-10 transition-colors group-hover:bg-transparent" />
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out scale-102 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 z-20">
                    <div className="p-2.5 rounded-full bg-black/60 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Card Content Footer */}
                <div className="p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#0ea5e9] font-bold">
                      {proj.category}
                    </span>
                    <span className={`text-[11px] font-sans ${isDayMode ? "text-neutral-400" : "text-white/40"}`}>
                      LinkFlow Engine Alpha v2.9
                    </span>
                  </div>

                  <h3 className={`font-sans font-semibold text-xl mt-3 ${isDayMode ? "text-neutral-900" : "text-white"}`}>
                    {proj.title}
                  </h3>
                  <p className={`font-sans text-xs mt-2 leading-relaxed ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                    {proj.desc}
                  </p>

                  {/* Built-in Telemetry Stats */}
                  <div className={`mt-6 pt-4 border-t flex justify-between items-center text-[10px] font-mono ${
                    isDayMode ? "border-black/5 text-neutral-500" : "border-white/5 text-white/30"
                  }`}>
                    <span>{proj.stats.l}</span>
                    <span className={`font-semibold ${isDayMode ? "text-neutral-900" : "text-sky-400"}`}>{proj.stats.r}</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

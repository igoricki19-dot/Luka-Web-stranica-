import { motion } from "motion/react";
import { Cpu, Layers, Sparkles, Sliders, Navigation, Radio } from "lucide-react";

interface ServicesProps {
  isDayMode: boolean;
}

export default function Services({ isDayMode }: ServicesProps) {
  const capabilities = [
    {
      icon: Cpu,
      title: "Synthetic Brand DNA",
      tag: "GENERATIVE IDENTITY",
      description: "We forge deep mathematical vectors that generate dynamic brand assets, responsive logos, color maps, and bespoke typography guidelines tailored automatically to your user base. Ready in milliseconds."
    },
    {
      icon: Layers,
      title: "Neural Interface Design",
      tag: "ADAPTIVE LAYOUTS",
      description: "Static interfaces are dead. We build UI networks that morph layout composition, typography sizing, contrast levels, and interactive density live, based on immediate visitor ergonomics and click-paths."
    },
    {
      icon: Sparkles,
      title: "Generative UI Engines",
      tag: "PROGRAMMATIC CODE",
      description: "Deploy robust, styled components generated dynamically by our cloud models. Users get layouts custom-built on-the-fly, styled perfectly using modern, highly performant component systems."
    },
    {
      icon: Sliders,
      title: "Aesthetic Algorithm Alignment",
      tag: "AI STRATEGY",
      description: "Align your internal generative workflows with precise mathematical guidelines to prevent chaotic or unpolished AI creations, assuring premium aesthetic outcomes every launch."
    },
    {
      icon: Navigation,
      title: "Algorithmic 3D Spatial Layouts",
      tag: "SPATIAL COMPUTING",
      description: "Automate design compositions for immersive web, augmented spaces, and physics-informed product designs using computational fluid models that respond dynamically to simulated friction."
    },
    {
      icon: Radio,
      title: "Autonomous Motion Kinetics",
      tag: "MICRO-INTERACTIONS",
      description: "Infuse custom physics into micro-animations. Motion coefficients are calculated on the scroll speed and user touch velocity to create responsive micro-movements of peak organic fidelity."
    }
  ];

  return (
    <section 
      id="capabilities" 
      className={`relative w-full py-28 px-6 md:px-16 transition-colors duration-700 ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900" : "bg-black text-white"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className={`font-sans text-xs uppercase tracking-widest font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
              [ SECTION 03 // CAPABILITIES ]
            </span>
            <h2 className={`font-serif italic text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
              Autonomous <span className="font-sans font-medium not-italic">Design Capabilities</span>.
            </h2>
          </div>
          <p className={`font-sans text-sm md:text-base max-w-md ${isDayMode ? "text-neutral-500" : "text-white/50"}`}>
            We bridge the gap between heavy software computing and pure elegance. Explore our modular capabilities designed to accelerate digital product cycles up to 100x.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group p-8 rounded-3xl border flex flex-col justify-between min-h-[320px] transition-all duration-300 ${
                  isDayMode 
                    ? "bg-white/45 border-black/15 hover:border-black/35 hover:bg-white shadow-[0_4px_16px_rgba(0,0,0,0.02)]" 
                    : "bg-white/[0.02] border-white/5 hover:border-white/15 hover:bg-white/[0.04] shadow-[0_4px_32px_rgba(0,0,0,0.25)]"
                }`}
                style={{ backdropFilter: "blur(20px)" }}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <div className={`p-4 rounded-2xl transition-all duration-300 ${isDayMode ? "bg-black/5" : "bg-white/5 group-hover:bg-white/10"}`}>
                      <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:rotate-12 ${isDayMode ? "text-black" : "text-white"}`} />
                    </div>
                    <span className="font-mono text-[9px] tracking-widest uppercase border rounded px-2.5 py-1 line-clamp-1 border-white/15 opacity-40">
                      {cap.tag}
                    </span>
                  </div>
                  
                  <h3 className={`font-sans font-medium text-[19px] mt-8 transition-colors duration-200 ${isDayMode ? "text-neutral-900" : "text-white"}`}>
                    {cap.title}
                  </h3>
                  <p className={`font-sans text-xs mt-3 leading-relaxed transition-colors duration-200 ${isDayMode ? "text-neutral-500" : "text-white/40 group-hover:text-white/50"}`}>
                    {cap.description}
                  </p>
                </div>
                
                <div className="mt-8 flex items-center justify-between pointer-events-none">
                  <span className={`font-sans text-[11px] font-semibold tracking-wider transition-colors duration-200 uppercase ${isDayMode ? "text-neutral-800" : "text-white/80"}`}>
                    Learn Engine Details →
                  </span>
                  <span className={`font-mono text-xs opacity-20 ${isDayMode ? "text-black" : "text-white"}`}>
                    0{idx + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

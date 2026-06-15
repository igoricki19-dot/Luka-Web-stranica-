import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Sparkles, Filter, CheckCircle } from "lucide-react";

interface ProcessProps {
  isDayMode: boolean;
}

export default function Process({ isDayMode }: ProcessProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: Brain,
      title: "Synaptic Briefing",
      subtitle: "STEP 01 // ANALYSIS",
      shortDesc: "Capturing client metrics and mapping neural parameters.",
      detailedDesc: "Interactive design starts with full synthesis. We feed your product requirements, demographic indicators, aesthetic inclinations, and performance indices into our Neural Alignment Models. This constructs a personalized mathematical design objective.",
      metrics: { title: "Neural Overlays", value: "32,000+ mappings" }
    },
    {
      icon: Sparkles,
      title: "Generative Co-Synthesis",
      subtitle: "STEP 02 // PROTOTYPING",
      shortDesc: "Generating up to 250 polished structural layouts.",
      detailedDesc: "Our generative models synthesise hundreds of diverse aesthetic compositions. Over a series of simulated generations, the system narrows down options using advanced visual contrast assessment, yielding elite designs in minutes.",
      metrics: { title: "Generation Rate", value: "240 layout variations/min" }
    },
    {
      icon: Filter,
      title: "Core Vector Polish",
      subtitle: "STEP 03 // REFINEMENT",
      shortDesc: "Auto-balancing contrast grids and micro-margins.",
      detailedDesc: "Human artists audit and calibrate the supreme layouts. We leverage absolute geometric scaling to mathematically position elements, verify color accessibility scores, adjust line weights, and align physical spring coefficients.",
      metrics: { title: "Precision Ratio", value: "Sub-pixel precision (0.01px)" }
    },
    {
      icon: CheckCircle,
      title: "High-Fidelity Output",
      subtitle: "STEP 04 // DEPLOYMENT",
      shortDesc: "Deploying directly into production-ready web assets.",
      detailedDesc: "The system bundles code, assets, metadata, and static items directly into pristine, lightweight React components styled beautifully with Tailwind. Ready for instant deployment to Cloud networks or standard setups.",
      metrics: { title: "Build Output", value: "100% production-ready" }
    }
  ];

  const ActiveIcon = steps[activeStep].icon;

  return (
    <section 
      id="process" 
      className={`relative w-full py-28 px-6 md:px-16 transition-colors duration-700 ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900 border-y border-black/5" : "bg-black text-white border-y border-white/5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className={`font-sans text-xs uppercase tracking-widest font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
            [ SECTION 04 // THE PROCESS ]
          </span>
          <h2 className={`font-serif italic text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
            Our <span className="font-sans font-medium not-italic">Computational Pipeline</span>.
          </h2>
        </div>

        {/* Interactive Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: List of Timeline Steps */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-6 md:p-8 rounded-3xl border transition-all duration-300 cursor-pointer flex gap-5 items-center relative overflow-hidden ${
                    isActive
                      ? isDayMode
                        ? "bg-white border-black/15 shadow-[0_12px_40px_rgba(0,0,0,0.06)] scale-[1.02]"
                        : "bg-white/[0.04] border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.4)] scale-[1.02]"
                      : isDayMode
                        ? "bg-transparent border-transparent hover:bg-black/5"
                        : "bg-transparent border-transparent hover:bg-white/5"
                  }`}
                >
                  <div className={`p-3 rounded-2xl transition-colors duration-200 ${
                    isActive 
                      ? isDayMode ? "bg-black text-white" : "bg-white text-black"
                      : isDayMode ? "bg-black/5 text-neutral-500" : "bg-white/5 text-white/40"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`font-mono text-[9px] tracking-widest block mb-1 ${
                      isActive ? "text-sky-500 font-semibold" : isDayMode ? "text-neutral-500" : "text-white/40"
                    }`}>
                      {step.subtitle}
                    </span>
                    <h3 className={`font-sans font-semibold text-[17px] ${
                      isActive ? "text-neutral-900 dark:text-white" : isDayMode ? "text-neutral-600" : "text-white/60"
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`font-sans text-[12px] mt-1 line-clamp-1 ${
                      isActive ? "text-neutral-500 dark:text-white/40" : isDayMode ? "text-neutral-400" : "text-white/30"
                    }`}>
                      {step.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Display Step Details dynamically */}
          <div className="lg:col-span-7">
            <div className={`p-8 md:p-12 rounded-3xl border min-h-[420px] flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
              isDayMode 
                ? "bg-white/45 border-black/15 shadow-sm" 
                : "bg-white/[0.02] border-white/5 shadow-black/40"
            }`}
              style={{ backdropFilter: "blur(20px)" }}
            >
              
              {/* Decorative Subtle Background Text */}
              <div className="absolute right-0 bottom-0 select-none pointer-events-none opacity-[0.02] font-serif italic text-[160px] translate-x-12 translate-y-20 leading-none">
                LinkFlow
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs px-3 py-1 rounded-full border ${isDayMode ? "border-black/5 bg-black/5 text-black" : "border-white/5 bg-white/5 text-sky-400"}`}>
                      {steps[activeStep].subtitle}
                    </span>
                  </div>

                  <h3 className={`font-serif italic text-3xl md:text-4xl mt-6 ${isDayMode ? "text-neutral-950" : "text-white"}`}>
                    Refining with <span className="font-sans font-medium not-italic">{steps[activeStep].title}</span>
                  </h3>

                  <p className={`font-sans text-sm md:text-base mt-6 leading-relaxed ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>
                    {steps[activeStep].detailedDesc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Status Display Metric */}
              <div className={`mt-10 pt-8 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isDayMode ? "border-black/5" : "border-white/5"}`}>
                <div>
                  <span className={`font-mono text-[10px] uppercase tracking-wider block ${isDayMode ? "text-neutral-400" : "text-white/30"}`}>
                    Active pipeline metric
                  </span>
                  <span className={`font-sans font-semibold text-sm mt-1 block ${isDayMode ? "text-neutral-800" : "text-sky-400"}`}>
                    {steps[activeStep].metrics.title}
                  </span>
                </div>
                <div className={`px-5 py-3 rounded-2xl font-mono text-xs ${isDayMode ? "bg-black/5 text-neutral-800 border border-black/5" : "bg-white/5 text-white border border-white/5"}`}>
                  {steps[activeStep].metrics.value}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

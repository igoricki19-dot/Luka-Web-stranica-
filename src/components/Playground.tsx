import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Terminal, Play, RotateCcw, Monitor, RefreshCw, Layers } from "lucide-react";

interface PlaygroundProps {
  isDayMode: boolean;
}

export default function Playground({ isDayMode }: PlaygroundProps) {
  const [prompt, setPrompt] = useState("Visual mobile fitness feed tracking running speeds");
  const [styleArchetype, setStyleArchetype] = useState<"apple" | "cyberpunk" | "swiss">("apple");
  const [isCompiling, setIsCompiling] = useState(false);
  const [isCompiled, setIsCompiled] = useState(true);
  const [compileLogs, setCompileLogs] = useState<string[]>([]);

  const promptPresets = [
    "Visual mobile fitness feed tracking running speeds",
    "Futuristic dark telemetry analytics grid mockup",
    "Clean minimal editorial newsletter layout composition"
  ];

  // Simulated compilation logs
  useEffect(() => {
    if (!isCompiling) return;
    setCompileLogs([]);
    const logs = [
      "SYNAPTIC_INITIATION: Parsing prompt tokens...",
      "NEURAL_ALIGNMENT: Aligning layout nodes with golden ratios...",
      "AESTHETIC_DECISION: Injecting " + styleArchetype.toUpperCase() + " typography definitions...",
      "CONTRAST_ASSURANCE: Verifying accessibility contrast scales...",
      "GRID_SYNTHESIS: Writing Tailwind CSS classes...",
      "SUCCESS: Neural Layout Co-synthesized successfully!"
    ];

    let currentLogIdx = 0;
    const interval = setInterval(() => {
      if (currentLogIdx < logs.length) {
        setCompileLogs(prev => [...prev, logs[currentLogIdx]]);
        currentLogIdx++;
      } else {
        clearInterval(interval);
        setIsCompiling(false);
        setIsCompiled(true);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [isCompiling, styleArchetype]);

  const handleCompile = () => {
    setIsCompiling(true);
    setIsCompiled(false);
  };

  return (
    <section 
      id="live" 
      className={`relative w-full py-28 px-6 md:px-16 transition-colors duration-700 ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900" : "bg-black text-white"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className={`font-sans text-xs uppercase tracking-widest font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
            [ SECTION 07 // INTERACTIVE DEMO ]
          </span>
          <h2 className={`font-serif italic text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
            Try it Live: <span className="font-sans font-medium not-italic">Neural UI Synthesizer</span>.
          </h2>
          <p className={`font-sans text-xs md:text-sm mt-3 max-w-xl ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
            Interact directly with our core aesthetic synthesis engine. Write your concept, select a design language, and let the computational algorithms construct a fully functional interface schema instantly.
          </p>
        </div>

        {/* Dashboard Split Container */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Controls column (4 cols) */}
          <div className="xl:col-span-4 flex flex-col gap-6 justify-between">
            
            {/* Box 1: Custom Prompt Input */}
            <div className={`p-6 md:p-8 rounded-3xl border ${
              isDayMode ? "bg-white border-black/10 shadow-sm" : "bg-white/[0.01] border-white/5 shadow-black/30"
            }`}>
              <label className={`font-mono text-[9px] uppercase tracking-widest block mb-3 font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                01 // Define Prompt Vector
              </label>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isCompiling}
                rows={3}
                placeholder="E.g. Dark high-contrast financial stock matrix..."
                className={`w-full p-4 rounded-2xl font-sans text-xs border leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-sky-500 transition-all ${
                  isDayMode 
                    ? "bg-neutral-50 text-neutral-800 border-black/10" 
                    : "bg-black text-white border-white/10"
                }`}
              />

              {/* Presets Toggle */}
              <div className="mt-4 flex flex-col gap-2">
                <span className={`font-sans text-[10px] ${isDayMode ? "text-neutral-400" : "text-white/30"}`}>
                  Or load demo presets:
                </span>
                <div className="flex flex-col gap-1.5">
                  {promptPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPrompt(preset)}
                      disabled={isCompiling}
                      className={`text-left text-[11px] font-sans px-3 py-1.5 rounded-lg border transition-all truncate text-ellipsis cursor-pointer ${
                        prompt === preset
                          ? isDayMode
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-white"
                          : isDayMode
                            ? "hover:bg-black/5 text-neutral-600 border-transparent"
                            : "hover:bg-white/5 text-white/50 border-transparent"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Box 2: Style Archetype Selective Trigger */}
            <div className={`p-6 md:p-8 rounded-3xl border ${
              isDayMode ? "bg-white border-black/10 shadow-sm" : "bg-white/[0.01] border-white/5 shadow-black/30"
            }`}>
              <label className={`font-mono text-[9px] uppercase tracking-widest block mb-4 font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                02 // Select Aesthetic Archetype
              </label>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "apple", label: "Neo-Apple" },
                  { id: "cyberpunk", label: "Cyberpunk" },
                  { id: "swiss", label: "Swiss Mono" }
                ].map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setStyleArchetype(style.id as any)}
                    disabled={isCompiling}
                    className={`py-3 rounded-xl text-center text-[11px] font-sans font-medium border transition-all cursor-pointer ${
                      styleArchetype === style.id
                        ? isDayMode
                          ? "bg-black text-white border-black"
                          : "bg-sky-500 text-white border-sky-500 shadow-md"
                        : isDayMode
                          ? "bg-neutral-50 border-black/10 text-neutral-600 hover:bg-neutral-100"
                          : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Compile Action button */}
            <button
              onClick={handleCompile}
              disabled={isCompiling}
              className={`w-full py-4.5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer text-xs font-sans font-semibold border transition-all ${
                isCompiling
                  ? "bg-neutral-800 text-white border-transparent cursor-not-allowed opacity-50"
                  : isDayMode
                    ? "bg-black text-white border-black hover:bg-neutral-800 shadow-md"
                    : "bg-white text-black border-white hover:bg-neutral-100 shadow-[0_4px_32px_rgba(255,255,255,0.15)]"
              }`}
            >
              {isCompiling ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Schema...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-current text-sky-400" />
                  <span>Compile Layout</span>
                </>
              )}
            </button>

          </div>

          {/* Right Preview Device Simulator column (8 cols) */}
          <div className="xl:col-span-8 flex flex-col gap-6">
            
            <div className={`rounded-3xl border flex flex-col overflow-hidden flex-1 min-h-[460px] ${
              isDayMode ? "bg-[#f4f4f4] border-black/10" : "bg-neutral-950 border-white/10"
            }`}>
              
              {/* Simulator Header Bar */}
              <div className={`px-6 py-4 flex items-center justify-between border-b ${
                isDayMode ? "bg-white border-black/10" : "bg-[#0c0c0c] border-white/10"
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className={`ml-3 font-mono text-[10px] tracking-widest ${isDayMode ? "text-neutral-400" : "text-white/30"}`}>
                    LIVE_RENDER://{styleArchetype.toUpperCase()}_STAGE
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="font-mono text-[9px] uppercase bg-green-500/10 text-green-500 px-2 py-0.5 rounded border border-green-500/20 font-semibold animate-pulse">
                    Live View Output
                  </span>
                </div>
              </div>

              {/* Simulator Main stage layout */}
              <div className="flex-1 p-6 flex flex-col justify-center relative overflow-hidden">
                
                {/* Loader Overlay */}
                <AnimatePresence>
                  {isCompiling && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/90 z-20 flex flex-col justify-center items-center p-8 backdrop-blur-md"
                    >
                      <Terminal className="w-8 h-8 text-sky-400 animate-pulse mb-4" />
                      <div className="w-44 h-1 bg-white/10 rounded-full overflow-hidden mb-8">
                        <motion.div 
                          className="h-full bg-sky-500"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 2.2, ease: "easeInOut" }}
                        />
                      </div>
                      
                      {/* Live compiling console lines */}
                      <div className="w-full max-w-md font-mono text-[11px] leading-6 text-gray-400 flex flex-col items-start gap-1">
                        {compileLogs.map((log, lIdx) => (
                          <div key={lIdx} className="truncate w-full text-left">
                            <span className="text-gray-600 mr-2">&gt;&gt;</span>
                            <span className={log.startsWith("SUCCESS") ? "text-green-400 font-bold" : ""}>{log}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simulated Generated Result Card Component! */}
                {isCompiled && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    
                    {/* APPLE ARCHETYPE VIEW */}
                    {styleArchetype === "apple" && (
                      <div className="w-full max-w-sm rounded-[24px] bg-white border border-black/10 shadow-[0_24px_64px_rgba(0,0,0,0.06)] p-6 text-black select-none">
                        <div className="flex justify-between items-center mb-8">
                          <div>
                            <span className="text-[10px] font-sans font-semibold text-neutral-400 tracking-widest uppercase">
                              Neural SynAura Engine
                            </span>
                            <h4 className="text-xl font-sans font-semibold tracking-tight mt-1 leading-none text-neutral-900">
                              Activity Analytics
                            </h4>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-semibold shadow-inner border border-black/5">
                            ⚡
                          </div>
                        </div>

                        {/* Interactive Spark graph lines */}
                        <div className="h-28 flex items-end gap-2 mb-6">
                          {[30, 48, 62, 53, 72, 85, 45, 92, 60].map((val, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${val}%` }}
                                transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
                                className="w-full rounded-t-lg bg-gradient-to-t from-black/85 to-neutral-400/90 relative group cursor-pointer hover:scale-105 transition-transform"
                              />
                              <span className="font-mono text-[9px] text-neutral-400 mt-2">M{i+1}</span>
                            </div>
                          ))}
                        </div>

                        {/* Prompt-sensitive description */}
                        <div className="p-3 bg-neutral-50 rounded-xl border border-black/5 text-[11px] font-sans text-neutral-500 leading-relaxed">
                          <strong>Active prompt mapping:</strong> {prompt}
                        </div>

                        {/* Bottom Actions */}
                        <div className="mt-6 flex gap-2">
                          <button className="flex-1 py-3 rounded-full text-[11px] font-sans font-medium bg-black text-white active:scale-95 transition-all">
                            Interact Schema
                          </button>
                        </div>
                      </div>
                    )}

                    {/* CYBERPUNK ARCHETYPE VIEW */}
                    {styleArchetype === "cyberpunk" && (
                      <div className="w-full max-w-sm rounded-[12px] bg-black border-2 border-yellow-400 shadow-[0_0_24px_rgba(234,179,8,0.2)] p-6 text-yellow-400 font-mono select-none relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-yellow-400 text-black px-3 py-1 text-[9px] font-bold uppercase tracking-widest">
                          Secured
                        </div>
                        <div className="flex justify-between items-center mb-6">
                          <div>
                            <span className="text-[9px] uppercase tracking-widest text-white/50 block">
                              SYSTEM TELEMETRY
                            </span>
                            <h4 className="text-lg uppercase mt-1 text-white font-bold tracking-tight">
                              NUCLEUS NODE
                            </h4>
                          </div>
                          <span className="text-xs text-white bg-white/5 p-2 border border-white/15 animate-ping duration-1000">
                            🛰️
                          </span>
                        </div>

                        <div className="flex gap-4 items-center justify-between my-6 border-y border-yellow-400/25 py-4">
                          <div>
                            <span className="text-[10px] text-white/50 uppercase">Synaptics</span>
                            <div className="text-xl font-bold font-mono text-white mt-1">99.2%</div>
                          </div>
                          <div>
                            <span className="text-[10px] text-white/50 uppercase">Aura flow</span>
                            <div className="text-xl font-bold font-mono text-yellow-400 mt-1">1,024/s</div>
                          </div>
                        </div>

                        <div className="p-3.5 bg-yellow-400/5 border border-yellow-400/20 text-[11px] text-white/80 leading-relaxed">
                          <strong className="text-yellow-400">[VECTOR]:</strong> {prompt}
                        </div>

                        <button className="w-full mt-6 py-3 bg-yellow-400 text-black font-semibold text-xs rounded hover:bg-yellow-300 active:scale-95 transition-all">
                          EXECUTE CONSOLE ENGINE
                        </button>
                      </div>
                    )}

                    {/* SWISS ARCHETYPE VIEW */}
                    {styleArchetype === "swiss" && (
                      <div className="w-full max-w-sm rounded-none bg-neutral-100 border-4 border-black p-8 text-black select-none font-sans">
                        <div className="flex flex-col mb-8">
                          <span className="text-[18px] font-bold uppercase tracking-tighter leading-none block border-b-2 border-black pb-2 text-black">
                            LinkFlow Design Bureau
                          </span>
                          <span className="text-[12px] font-sans font-light text-neutral-500 tracking-normal mt-2 block">
                            Composition Layout: Swiss grid System
                          </span>
                        </div>

                        <h4 className="text-3xl font-bold uppercase tracking-tight text-black leading-none mb-4">
                          ACCESSIBLE MATRIX
                        </h4>

                        <p className="text-[12.5px] font-sans text-neutral-800 leading-relaxed font-light mb-6">
                          {prompt}. Designed with extreme grid discipline, sans-serif dominance, and clean structured layout hierarchies.
                        </p>

                        <div className="grid grid-cols-2 gap-4 border-t border-black pt-4">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-black block">Grid density</span>
                            <span className="text-[13px] font-sans">12 Column Modular</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold text-black block">Aspect align</span>
                            <span className="text-[13px] font-sans">1:1.618 Golden Ratio</span>
                          </div>
                        </div>
                      </div>
                    )}

                  </motion.div>
                )}

              </div>
              
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

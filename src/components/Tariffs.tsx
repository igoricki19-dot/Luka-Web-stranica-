import { useState } from "react";
import { motion } from "motion/react";
import { Check, Info } from "lucide-react";

interface TariffsProps {
  isDayMode: boolean;
}

export default function Tariffs({ isDayMode }: TariffsProps) {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually");

  const tariffs = [
    {
      name: "Starter Core",
      tag: "SOLO DEVELOPERS",
      price: billingPeriod === "annually" ? 149 : 199,
      period: "/month",
      desc: "Perfect for single creators looking to bootstrap their creative systems using neural algorithms.",
      features: [
        "Synthetic Brand DNA (1 active brand)",
        "Neural Interface Layouts (Up to 3 systems)",
        "Standard layout export (PNG/SVG)",
        "100 dynamic generations / month",
        "Community support channel Access"
      ],
      isPopular: false
    },
    {
      name: "Neural Growth",
      tag: "DEDICATED TEAMS",
      price: billingPeriod === "annually" ? 389 : 499,
      period: "/month",
      desc: "Our prime pipeline tier. Custom styled engines and automated spatial models crafted for real products.",
      features: [
        "Unlimited brand vectors",
        "Infinite Neural Interface systems",
        "React & Tailwind full component code exports",
        "5,000 advanced generations / month",
        "Priority computational server queue",
        "Dynamic micro-interaction spring calculators"
      ],
      isPopular: true
    },
    {
      name: "Autonomous Enterprise",
      tag: "GLOBAL ENTERPRISES",
      price: 1250,
      period: "/month",
      desc: "Custom high-contrast setups with private generative weights refined exactly for your agency culture.",
      features: [
        "Bespoke private-tier model fine-tuning",
        "Unlimited generation cycles",
        "Dedicated computational hardware allocation",
        "Direct Slack & video API advisory (1 on 1)",
        "Zero-latency custom microsecond SLAs",
        "Custom legal license for private assets"
      ],
      isPopular: false
    }
  ];

  return (
    <section 
      id="tariffs" 
      className={`relative w-full py-28 px-6 md:px-16 transition-colors duration-700 ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900 border-t border-black/5" : "bg-black text-white border-t border-white/5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header with Monthly/Annually Selector */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className={`font-sans text-xs uppercase tracking-widest font-semibold ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
              [ SECTION 06 // SYSTEM TARIFFS ]
            </span>
            <h2 className={`font-serif italic text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight ${isDayMode ? "text-neutral-800" : "text-neutral-100"}`}>
              Flexible <span className="font-sans font-medium not-italic">Engine Tariffs</span>.
            </h2>
          </div>

          {/* Monthly/Yearly toggle */}
          <div className="flex items-center gap-4">
            <span className={`font-sans text-xs ${billingPeriod === "annually" ? "opacity-100 font-semibold" : "opacity-50"}`}>
              Save 25% (Annually)
            </span>
            <div className={`p-1 rounded-full border flex items-center relative select-none w-32 h-10 ${
              isDayMode ? "bg-black/5 border-black/5" : "bg-white/5 border-white/5"
            }`}>
              <motion.div
                className="absolute h-8 rounded-full bg-white shadow-sm pointer-events-none"
                animate={{ x: billingPeriod === "annually" ? 2 : 62, width: billingPeriod === "annually" ? 64 : 58 }}
                transition={{ type: "spring", stiffness: 380, damping: 25 }}
                style={{ 
                  background: isDayMode ? "#000" : "#fff",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}
              />
              <button
                onClick={() => setBillingPeriod("annually")}
                className={`flex-1 text-[11px] font-sans font-semibold tracking-wider text-center relative z-10 cursor-pointer ${
                  billingPeriod === "annually" ? (isDayMode ? "text-white" : "text-black") : (isDayMode ? "text-black/50" : "text-white/55")
                }`}
              >
                YEAR
              </button>
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`flex-1 text-[11px] font-sans font-semibold tracking-wider text-center relative z-10 cursor-pointer ${
                  billingPeriod === "monthly" ? (isDayMode ? "text-white" : "text-black") : (isDayMode ? "text-black/50" : "text-white/55")
                }`}
              >
                MONTH
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tariffs.map((tariff, idx) => {
            return (
              <div
                key={tariff.name}
                className={`relative rounded-3xl p-8 md:p-10 border flex flex-col justify-between transition-all duration-300 ${
                  tariff.isPopular
                    ? isDayMode
                      ? "bg-white border-sky-400/50 shadow-[0_16px_48px_rgba(14,165,233,0.06)]"
                      : "bg-white/[0.03] border-sky-500/40 shadow-[0_16px_48px_rgba(14,165,233,0.15)]"
                    : isDayMode
                      ? "bg-white/40 border-black/10 hover:border-black/20"
                      : "bg-white/[0.01] border-white/5 hover:border-white/10"
                }`}
              >
                {/* Popular Pill badge */}
                {tariff.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[9px] font-mono tracking-widest uppercase bg-sky-500 text-white font-semibold shadow-md">
                    MOST DEPLOYED ENGINE
                  </span>
                )}

                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] tracking-widest uppercase opacity-40">
                        {tariff.tag}
                      </span>
                      <h3 className={`font-sans font-semibold text-2xl mt-1 ${isDayMode ? "text-neutral-900" : "text-white"}`}>
                        {tariff.name}
                      </h3>
                    </div>
                  </div>

                  {/* Price Block */}
                  <div className="mt-8 flex items-baseline">
                    <span className={`font-serif italic text-5xl font-bold tracking-tight ${isDayMode ? "text-neutral-950" : "text-white"}`}>
                      ${tariff.price}
                    </span>
                    <span className={`font-sans text-xs ml-1.5 opacity-40`}>
                      {tariff.period}
                    </span>
                  </div>

                  <p className={`font-sans text-xs mt-4 leading-relaxed ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                    {tariff.desc}
                  </p>

                  {/* Divider line */}
                  <div className={`my-8 border-t ${isDayMode ? "border-black/5" : "border-white/5"}`} />

                  {/* Features Checklist */}
                  <div className="flex flex-col gap-4">
                    {tariff.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex gap-3 items-start">
                        <div className={`p-0.5 rounded-full mt-0.5 ${isDayMode ? "bg-black/5 text-black" : "bg-white/10 text-sky-400"}`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className={`font-sans text-xs leading-none ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Select Gumb / Call-To-Action */}
                <div className="mt-12">
                  <button
                    className={`w-full py-4 rounded-full text-xs font-sans font-medium hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer ${
                      tariff.isPopular
                        ? "bg-sky-500 text-white hover:bg-sky-600 shadow-[0_4px_16px_rgba(14,165,233,0.3)]"
                        : isDayMode
                          ? "bg-black text-white hover:bg-neutral-800"
                          : "bg-white text-black hover:bg-neutral-100"
                    }`}
                  >
                    Initialize Connection
                  </button>
                  <div className="flex items-center gap-1.5 justify-center mt-3 opacity-30">
                    <Info className="w-3 h-3" />
                    <span className="font-sans text-[9px] uppercase tracking-wider">Cancelable anytime</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

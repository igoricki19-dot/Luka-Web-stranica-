import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MapPin, Mail, Sparkles, Globe, Calendar, CheckCircle } from "lucide-react";

interface FooterProps {
  isDayMode: boolean;
}

export default function Footer({ isDayMode }: FooterProps) {
  const [subEmail, setSubEmail] = useState("");
  const [subSuccess, setSubSuccess] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubSuccess(true);
    setTimeout(() => {
      setSubEmail("");
      setSubSuccess(false);
    }, 4000);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim()) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingName("");
      setBookingEmail("");
      setBookingSuccess(false);
    }, 5000);
  };

  return (
    <footer 
      className={`relative w-full py-20 px-6 md:px-16 transition-colors duration-700 border-t ${
        isDayMode ? "bg-[#eaeaea] text-neutral-900 border-black/10" : "bg-black text-white border-white/5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* Top Split: Interactive Booking Form (Left) & Subscription with Navigation maps (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16 pb-16 border-b border-inherit">
          
          {/* Interactive Booking Callout (5 Columns) */}
          <div className="lg:col-span-5">
            <div className={`p-8 rounded-3xl border relative overflow-hidden transition-all duration-300 ${
              isDayMode 
                ? "bg-white border-black/15 shadow-sm" 
                : "bg-white/[0.01] border-white/5 shadow-black/45"
            }`}>
              
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span className={`font-mono text-[9px] uppercase tracking-widest ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                  Initialize consultation
                </span>
              </div>

              <h3 className={`font-serif italic text-2xl md:text-3xl ${isDayMode ? "text-neutral-900" : "text-white"}`}>
                Book your <span className="font-sans font-medium not-italic">Neural Brief</span>.
              </h3>
              <p className={`font-sans text-xs mt-3 leading-relaxed mb-6 ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                Ready to transform your visual structures? Submit your contact below and let LinkFlow™ design engineers prepare a customized, AI-optimized brand brief for your product.
              </p>

              <AnimatePresence mode="wait">
                {bookingSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-5 rounded-2xl bg-green-500/10 border border-green-500/20 text-center flex flex-col items-center"
                  >
                    <CheckCircle className="w-8 h-8 text-green-500 mb-2 animate-bounce" />
                    <h4 className="font-sans font-semibold text-sm text-green-400">Brief Initialized Successfully</h4>
                    <p className={`font-sans text-[11px] mt-1.5 leading-relaxed ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>
                      We have queued your product attributes. A LinkFlow consultant will transmit your custom brief directly to <strong>{bookingEmail}</strong> within 12 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBooking} className="flex flex-col gap-3">
                    <input
                      required
                      type="text"
                      placeholder="Your Brand / Company Name"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className={`w-full p-3.5 rounded-xl text-xs font-sans border focus:outline-none focus:ring-1 focus:ring-sky-500 ${
                        isDayMode 
                          ? "bg-neutral-50 border-black/10 text-neutral-800" 
                          : "bg-black border-white/10 text-white"
                      }`}
                    />
                    <input
                      required
                      type="email"
                      placeholder="Direct Contact Email"
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      className={`w-full p-3.5 rounded-xl text-xs font-sans border focus:outline-none focus:ring-1 focus:ring-sky-500 ${
                        isDayMode 
                          ? "bg-neutral-50 border-black/10 text-neutral-800" 
                          : "bg-black border-white/10 text-white"
                      }`}
                    />
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl text-xs font-sans font-semibold bg-sky-500 text-white hover:bg-sky-600 transition-all cursor-pointer shadow-md select-none"
                    >
                      Request Interactive Blueprint
                    </button>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Navigation Directory and Newsletter (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Newsletter input card */}
            <div className="mb-10 max-w-md">
              <h4 className={`font-sans font-semibold text-sm uppercase tracking-wider ${isDayMode ? "text-neutral-800" : "text-white"}`}>
                03 // Synaptic Chronicles newsletter
              </h4>
              <p className={`font-sans text-xs mt-2 leading-relaxed ${isDayMode ? "text-neutral-500" : "text-white/40"}`}>
                Receive computational design studies, neural alignment guides, and early access beta releases directly inside your mailbox.
              </p>

              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2 w-full">
                <input
                  required
                  type="email"
                  placeholder="Enter direct mailing vector"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className={`flex-1 p-3.5 rounded-xl text-xs font-sans border focus:outline-none focus:ring-1 focus:ring-sky-500 ${
                    isDayMode 
                      ? "bg-white border-black/10 text-neutral-800" 
                      : "bg-white/[0.03] border-white/10 text-white"
                  }`}
                />
                <button
                  type="submit"
                  disabled={subSuccess}
                  className={`px-4.5 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                    subSuccess 
                      ? "bg-green-500 text-white" 
                      : "bg-sky-500 text-white hover:bg-sky-600"
                  }`}
                  aria-label="Submit subscriber email"
                >
                  {subSuccess ? <CheckCircle className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                </button>
              </form>
              {subSuccess && (
                <span className="font-mono text-[10px] text-green-500 mt-2 block font-medium">
                  Connection secure. Subscription completed!
                </span>
              )}
            </div>

            {/* Quick Links Map */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest block opacity-40 mb-3">
                  System Maps
                </span>
                <div className="flex flex-col gap-2 text-xs">
                  <a href="#purpose" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>Purpose Manifesto</a>
                  <a href="#capabilities" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>Capabilities</a>
                  <a href="#process" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>Process Pipeline</a>
                  <a href="#live" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>Try it Live</a>
                </div>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest block opacity-40 mb-3">
                  Tariffs Directory
                </span>
                <div className="flex flex-col gap-2 text-xs">
                  <a href="#tariffs" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>Tariffs Tier</a>
                  <a href="#" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>License Terms</a>
                  <a href="#" className={`hover:underline ${isDayMode ? "text-neutral-600" : "text-white/60"}`}>Cancel Policies</a>
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="font-mono text-[9px] uppercase tracking-widest block opacity-40 mb-3">
                  Telemetry Coordinates
                </span>
                <div className="flex flex-col gap-3 text-xs opacity-60">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Zürich Office, CH</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>aesthetic@linkflow.ai</span>
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom copyright mapping & localization detail */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] opacity-40">
          <div>
            <span>© 2026 LinkFlow™ Incorporated. All neural design vectors authorized.</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono">
            <Globe className="w-3.5 h-3.5" />
            <span className="uppercase">LinkFlow Alpha Net Node v3.04.1</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

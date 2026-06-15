import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, UserPlus, LogIn, Globe, User } from "lucide-react";

interface NavbarProps {
  isDayMode: boolean;
}

export default function Navbar({ isDayMode }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Purpose");

  // Nav Links Configuration
  const navLinks = [
    { name: "Purpose", href: "#purpose" },
    { name: "Capabilities", href: "#capabilities" },
    { name: "Pipeline", href: "#process" },
    { name: "Designs", href: "#portfolio" },
    { name: "Tariffs", href: "#tariffs" },
  ];

  return (
    <>
      {/* Prime Navigation Header bar */}
      <nav 
        id="nike-main-navbar" 
        className="absolute top-0 left-0 w-full z-50 px-6 py-5 md:px-12 md:py-6 select-none animate-fade-in"
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between w-full">
          
          {/* 1. Lijevo: Brand Logo */}
          <div className="flex-1 flex justify-start">
            <div id="nav-brand-logo" className="flex items-center">
              <a 
                href="#" 
                className={`font-sans font-semibold text-[20px] tracking-tight transition-colors duration-300 ${
                  isDayMode ? "text-neutral-900" : "text-white"
                }`}
              >
                LinkFlow<span className={`text-[11px] align-super ml-0.5 transition-colors duration-300 ${isDayMode ? "text-neutral-600" : "text-white/80"}`}>™</span>
              </a>
            </div>
          </div>

          {/* 2. Sredina: Zaobljeni "Pill" Nav (stiliziran po slici) */}
          <div className="flex-none flex justify-center">
            <div 
              id="desktop-pill-nav" 
              className={`hidden md:flex items-center border rounded-full px-2 py-1.5 shadow-lg transition-all duration-300 ${
                isDayMode 
                  ? "bg-black/[0.04] backdrop-blur-[35px] border-black/10 hover:bg-black/[0.06] hover:border-black/15 shadow-black/5" 
                  : "bg-white/[0.04] backdrop-blur-[35px] border-white/10 hover:bg-white/[0.06] hover:border-white/15 shadow-black/20"
              }`}
            >
              <div className="flex items-center space-x-1">
                {navLinks.map((link) => {
                  const isActive = activeTab === link.name;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setActiveTab(link.name)}
                      className={`px-4 py-1.5 text-[12px] font-sans font-medium rounded-full transition-all duration-200 cursor-pointer ${
                        isActive 
                          ? isDayMode 
                            ? "text-black bg-black/10 font-semibold" 
                            : "text-white bg-white/10 font-semibold"
                          : isDayMode 
                            ? "text-black/60 hover:text-black hover:bg-black/[0.02]" 
                            : "text-white/60 hover:text-white hover:bg-white/[0.02]"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
                <a
                  href="#live"
                  className={`ml-1 px-4 py-1.5 font-sans font-medium text-[12px] rounded-full transition-all duration-200 active:scale-95 ${
                    isDayMode 
                      ? "bg-black text-white hover:bg-neutral-800"
                      : "bg-white text-black hover:bg-neutral-200"
                  }`}
                >
                  Try it Live
                </a>
              </div>
            </div>
          </div>

          {/* 3. Desno: Korisnički gumbi */}
          <div className="flex-1 flex justify-end">
            <div 
              id="desktop-actions" 
              className={`hidden md:flex items-center space-x-6 transition-colors duration-300 ${
                isDayMode ? "text-neutral-800" : "text-white/70"
              }`}
            >
              <a
                href="#sign-up"
                className={`flex items-center space-x-1.5 text-[12px] transition-all duration-200 select-none cursor-pointer ${
                  isDayMode ? "hover:text-black" : "hover:text-white"
                }`}
              >
                <User size={13} className={isDayMode ? "text-black/50" : "text-white/50"} />
                <span>Sign Me Up!</span>
              </a>
              <a
                href="#enter"
                className={`flex items-center space-x-1.5 text-[12px] transition-all duration-200 select-none cursor-pointer ${
                  isDayMode ? "hover:text-black" : "hover:text-white"
                }`}
              >
                <span>Enter</span>
                <LogIn size={13} className={isDayMode ? "text-black/50" : "text-white/50"} />
              </a>
            </div>

            {/* Hamburger Toggle (Mobile / Tablet) */}
            <div id="mobile-toggle-btn" className="flex md:hidden items-center gap-3">
              <a 
                href="#live" 
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold tracking-normal transition-all duration-300 ${
                  isDayMode ? "bg-black text-white" : "bg-white text-black"
                }`}
              >
                Try Live
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                className={`p-1.5 rounded-full border transition-all duration-200 cursor-pointer active:scale-95 ${
                  isDayMode 
                    ? "bg-white/85 border-black/10 text-black" 
                    : "bg-black/40 border-white/10 text-white"
                }`}
              >
                {menuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>

        </div>
      </nav>

      {/* Full-width Screen Mobile Overlay & Sliding Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop dimming wrapper with linear transitions and 20px blur */}
            <motion.div
              id="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-[20px] z-45 md:hidden"
            />

            {/* Content Drawer layout with Spring Physics and Staggered entry */}
            <motion.div
              id="mobile-nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 170 }}
              className={`fixed right-0 top-0 bottom-0 w-[320px] max-w-[80vw] border-l z-50 p-6 flex flex-col justify-between md:hidden transition-all duration-300 ${
                isDayMode 
                  ? "bg-white/95 border-black/10 text-neutral-900" 
                  : "bg-neutral-950/95 border-white/10 text-white"
              }`}
            >
              {/* Top Drawer Controls */}
              <div id="drawer-header" className="flex justify-between items-center mb-10">
                <span className="font-sans font-semibold text-lg">LinkFlow™</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className={`p-2 rounded-full border transition-colors duration-200 cursor-pointer ${
                    isDayMode 
                      ? "bg-neutral-100 border-black/10 text-black hover:text-black/80" 
                      : "bg-neutral-900 border-white/10 text-white hover:text-white/80"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Typographic Navigation Links with Staggered progress delay */}
              <div id="drawer-menu-links" className="flex flex-col gap-6 py-4">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`font-sans text-[16px] font-medium transition-colors duration-300 block py-2 border-b ${
                        isDayMode 
                          ? "text-neutral-700 hover:text-black border-black/5" 
                          : "text-white/70 hover:text-white border-white/5"
                      }`}
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </div>

              {/* Action and detail container inside drawer bottom */}
              <div id="drawer-footer-actions" className="flex flex-col gap-4 mt-auto">
                <a
                  href="#sign-up"
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-full border text-xs font-medium transition-all duration-200 ${
                    isDayMode 
                      ? "border-black/10 bg-black/5 text-neutral-900 hover:bg-black/10" 
                      : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Sign Me Up!</span>
                </a>
                <a
                  href="#enter"
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isDayMode 
                      ? "bg-black text-white hover:bg-neutral-800" 
                      : "bg-white text-black hover:bg-neutral-200"
                  }`}
                >
                  <span>Enter</span>
                  <LogIn className="w-4 h-4" />
                </a>

                {/* Regional localization metadata inline */}
                <div id="drawer-locale" className="flex items-center gap-1.5 opacity-40 mt-6 justify-center">
                  <Globe className="w-3.5 h-3.5" />
                  <span className="font-sans text-[10px] uppercase tracking-wider">Global Portal</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

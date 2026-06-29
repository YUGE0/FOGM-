/* eslint-disable react/prop-types */
import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useScroll, useTransform, useSpring, animate, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { handleRedirectNew } from "../lib/redirectLocationHandler";

const milestones = [
  { year: "Heritage", category: "OUR HERITAGE", title: "Three decades in precious metals — and counting.", description: "From a physical silver trade in 1991 to managing volume on global exchanges. Scroll through the milestones that built FOGM's institutional foundation.", bullets: [], metric: "", metricSub: "", color: "#6366f1", glow: "rgba(99,102,241,0.35)", glowPosition: "80% 30%", glowSecondary: "rgba(99,102,241,0.12)", glowSecondaryPosition: "20% 70%" },
  { year: "1991", category: "ORIGINS", title: "Physical silver trading begins in India.", description: "The journey starts on the trading floor — physical silver, traded hand to hand. The bullion fundamentals that still anchor everything FOGM does.", bullets: ["Physical silver trading", "Built on bullion fundamentals"], metric: "Silver", metricSub: "The first trade", color: "#4f46e5", glow: "rgba(79,70,229,0.35)", glowPosition: "75% 40%", glowSecondary: "rgba(79,70,229,0.12)", glowSecondaryPosition: "25% 65%" },
  { year: "1992", category: "EXCHANGE VOLUME", title: "Channelling volume through the MCX exchange, Mumbai.", description: "Within a year, we began passing trading volume through the MCX exchange in Mumbai — the first step from physical trade to organised exchange flow.", bullets: ["Volume on MCX, Mumbai", "From physical to exchange flow"], metric: "MCX", metricSub: "Mumbai exchange", color: "#10b981", glow: "rgba(16,185,129,0.4)", glowPosition: "85% 35%", glowSecondary: "rgba(16,185,129,0.15)", glowSecondaryPosition: "20% 75%" },
  { year: "1994", category: "PAN-INDIA EXPORT", title: "Exporting physical silver and gold, pan-India.", description: "Physical silver and gold exported across India, scaling the business well beyond a single market.", bullets: ["Silver & gold exported", "Markets across India"], metric: "Pan-India", metricSub: "Gold & silver export", color: "#06b6d4", glow: "rgba(6,182,212,0.35)", glowPosition: "80% 40%", glowSecondary: "rgba(6,182,212,0.12)", glowSecondaryPosition: "25% 60%" },
  { year: "1994", category: "BROKERAGE", title: "A brokerage that captured India's metal hubs.", description: "A brokerage launched in India that, within two years, captured the country's major trading centres — trading metals and indices, with the highest volumes in precious metals across Zaveri Bazaar (Mumbai), Kucha Mahajani (Delhi), and Rajkot & Surat (Gujarat).", bullets: ["Mumbai • Delhi • Gujarat", "Zaveri Bazaar & Kucha Mahajani", "Rajkot & Surat hubs", "Highest precious-metal volumes"], metric: "3 regions", metricSub: "Captured in 2 years", color: "#f59e0b", glow: "rgba(245,158,11,0.35)", glowPosition: "85% 45%", glowSecondary: "rgba(245,158,11,0.12)", glowSecondaryPosition: "20% 70%" },
  { year: "2002", category: "DUBAI", title: "To Dubai — managing DGCX, founding Vinayaka Overseas.", description: "Relocated to Dubai to manage activity on the DGCX exchange, and founded Vinayaka Overseas in the DMCC to trade and pass volume on DGCX.", bullets: ["Managing DGCX activity", "Vinayaka Overseas — DMCC", "Dubai base established"], metric: "DMCC", metricSub: "Vinayaka Overseas, Dubai", color: "#a855f7", glow: "rgba(168,85,247,0.35)", glowPosition: "25% 65%", glowSecondary: "rgba(168,85,247,0.12)", glowSecondaryPosition: "75% 35%" },
  { year: "Today", category: "THE NEXT CHAPTER", title: "Build your future on a proven foundation.", description: "Thirty-five years of FX and bullion heritage, now at your service. Open an account with the regulated FOGM entity for your region.", bullets: [], metric: "", metricSub: "", color: "#6366f1", glow: "rgba(99,102,241,0.35)", glowPosition: "80% 30%", glowSecondary: "rgba(99,102,241,0.12)", glowSecondaryPosition: "20% 70%" }
];

/* ── Enhancement 1: Floating Particle Constellation ── */
function Particle({ p, scrollYProgress }) {
  const y = useTransform(scrollYProgress, [0, 1], [p.y - 20 * p.speed, p.y + 20 * p.speed]);
  return (
    <motion.div
      style={{ left: `${p.x}%`, top: y, width: p.size, height: p.size, opacity: p.opacity }}
      className="absolute rounded-full bg-white pointer-events-none"
    />
  );
}

function FloatingParticles({ scrollYProgress }) {
  const particles = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      speed: 0.3 + Math.random() * 0.7,
      opacity: 0.08 + Math.random() * 0.15
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {particles.map((p) => (
        <Particle key={p.id} p={p} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
}

/* ── Enhancement 7: Noise Texture Overlay ── */
function NoiseOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[2] opacity-[0.018]">
      <svg width="100%" height="100%">
        <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}

function MilestoneSection({ milestone, index, activeSection }) {
  const isVisible = activeSection === index;
  const sectionRef = useRef(null);
  const isLast = index === milestones.length - 1;
  const isFirst = index === 0;

  const { scrollYProgress: sectionScrollY } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothScrollY = useSpring(sectionScrollY, { stiffness: 45, damping: 15, mass: 0.8 });
  const watermarkX = useTransform(smoothScrollY, [0, 1], [250, -250]);
  const watermarkOpacity = useTransform(smoothScrollY, [0, 0.5, 1], [0.015, 0.05, 0.015]);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };
  const itemVariants = { hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } } };

  const handleCTA = (e) => { e.preventDefault(); handleRedirectNew(false); };

  // Lighter shade for gradient text
  const lighterColor = milestone.color + "99";

  return (
    <section ref={sectionRef} className={`w-full h-screen flex snap-start relative overflow-hidden px-6 sm:px-12 md:px-24 pointer-events-none ${isFirst || isLast ? "items-center justify-center" : "items-start justify-start pt-[18vh] sm:pt-[22vh]"}`}>
      {/* Watermark */}
      {!isFirst && !isLast && (
        <motion.div style={{ x: watermarkX, opacity: watermarkOpacity, color: milestone.color, fontFamily: "'Cormorant Garamond', Georgia, serif" }} className="absolute right-4 bottom-16 sm:right-16 sm:bottom-24 text-[13rem] sm:text-[22rem] md:text-[30rem] lg:text-[36rem] font-light select-none pointer-events-none z-0 tracking-tighter leading-none">{milestone.year}</motion.div>
      )}

      {isFirst || isLast ? (
        <motion.div variants={containerVariants} initial="hidden" animate={isVisible ? "visible" : "hidden"} className="w-full flex flex-col items-center text-center max-w-5xl mx-auto space-y-6 relative z-10 px-4 sm:px-6">
          <motion.div variants={itemVariants} className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase opacity-90" style={{ color: milestone.color }}>— {milestone.category}</motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extralight text-white leading-[1.1] tracking-tight max-w-4xl" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{milestone.title}</motion.h1>
          <motion.p variants={itemVariants} className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-light">{milestone.description}</motion.p>

          {isLast ? (
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 z-20 pointer-events-auto w-full sm:w-auto">
              <button onClick={handleCTA} className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm sm:text-base shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300 cursor-pointer">Open an account &rarr;</button>
              <Link to="/legal" className="w-full sm:w-auto px-8 py-3.5 border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold rounded-lg text-sm sm:text-base transition-all duration-300 text-center">Read our disclosures</Link>
            </motion.div>
          ) : (
            /* Enhancement 5: Animated scroll indicator */
            <motion.div variants={itemVariants} className="flex flex-col items-center pt-12 gap-3">
              <span className="text-[9px] sm:text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">SCROLL TO BEGIN</span>
              <div className="relative w-8 h-12 rounded-full border border-white/20 flex items-start justify-center pt-2">
                <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="w-1 h-2.5 rounded-full bg-white/60" />
              </div>
            </motion.div>
          )}
        </motion.div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate={isVisible ? "visible" : "hidden"} className="max-w-5xl w-full flex flex-col justify-center items-start space-y-5 relative z-10 px-4 sm:px-8 md:px-16">
          <motion.div variants={itemVariants} className="text-base sm:text-lg font-bold tracking-widest font-sans" style={{ color: milestone.color }}>{milestone.year}</motion.div>
          <motion.div variants={itemVariants} className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase" style={{ color: milestone.color }}>— {milestone.category}</motion.div>

          {/* Enhancement 2: Horizontal accent line with gradient fade */}
          <motion.div variants={itemVariants} className="w-32 sm:w-48 h-[1px]" style={{ background: `linear-gradient(to right, ${milestone.color}, transparent)` }} />

          <motion.h2 variants={itemVariants} className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-light text-white leading-[1.1] tracking-tight max-w-4xl" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{milestone.title}</motion.h2>
          <motion.p variants={itemVariants} className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl font-light">{milestone.description}</motion.p>

          {milestone.bullets.length > 0 && (
            /* Enhancement 4: Glassmorphism stat card */
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 w-full max-w-3xl bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 sm:p-8">
              <ul className="space-y-4">
                {milestone.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: milestone.color }} />
                    <span className="leading-relaxed font-light">{b}</span>
                  </li>
                ))}
              </ul>
              {milestone.metric && (
                <div className="border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-10 flex flex-col justify-center">
                  {/* Enhancement 6: Gradient text on metric */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 1.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl sm:text-6xl font-normal tracking-tight"
                    style={{ background: `linear-gradient(135deg, ${milestone.color}, ${lighterColor})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >{milestone.metric}</motion.div>
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-[0.2em] mt-2 font-medium">{milestone.metricSub}</div>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </section>
  );
}

function Journey() {
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll();
  const scrollAnimationRef = useRef(null);

  useEffect(() => {
    const stopScrollAnimation = () => {
      if (scrollAnimationRef.current) {
        scrollAnimationRef.current.stop();
        scrollAnimationRef.current = null;
      }
    };
    window.addEventListener("wheel", stopScrollAnimation, { passive: true });
    window.addEventListener("touchmove", stopScrollAnimation, { passive: true });
    return () => {
      window.removeEventListener("wheel", stopScrollAnimation);
      window.removeEventListener("touchmove", stopScrollAnimation);
    };
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Plus+Jakarta+Sans:wght@200..800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("snap-y", "snap-mandatory", "scroll-smooth");
    return () => html.classList.remove("snap-y", "snap-mandatory", "scroll-smooth");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const index = Math.round(window.scrollY / window.innerHeight);
      setActiveSection(index);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { if (activeSection < milestones.length) scrollToSection(activeSection + 1); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { if (activeSection > 0) scrollToSection(activeSection - 1); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection]);

  const scrollToSection = (index) => {
    if (scrollAnimationRef.current) {
      scrollAnimationRef.current.stop();
    }
    const targetScrollY = index * window.innerHeight;
    scrollAnimationRef.current = animate(window.scrollY, targetScrollY, {
      type: "tween",
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        window.scrollTo({
          top: latest,
          behavior: "auto"
        });
      },
      onComplete: () => {
        scrollAnimationRef.current = null;
      }
    });
  };

  const showTracker = activeSection < milestones.length;
  const activeColorSolid = milestones[activeSection]?.color || "#6366f1";
  const activeColor = milestones[activeSection]?.glow || "rgba(99,102,241,0.35)";
  const activeColorSecondary = milestones[activeSection]?.glowSecondary || "rgba(99,102,241,0.12)";

  return (
    <>
      <Header />
      <div className="w-full bg-[#030B20] text-white relative font-sans" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

        {/* Enhancement 7: Noise texture */}
        <NoiseOverlay />

        {/* Enhancement 1: Floating particles */}
        <FloatingParticles scrollYProgress={scrollYProgress} />

        {/* Dynamic ambient glows */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <motion.div animate={{ background: `radial-gradient(circle at ${milestones[activeSection]?.glowPosition || "80% 40%"}, ${activeColor} 0%, transparent 70%)` }} transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 opacity-80" />
          <motion.div animate={{ background: `radial-gradient(circle at ${milestones[activeSection]?.glowSecondaryPosition || "20% 70%"}, ${activeColorSecondary} 0%, transparent 50%)` }} transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 opacity-60" />
        </div>

        {/* Sections */}
        {milestones.map((m, idx) => <MilestoneSection key={idx} milestone={m} index={idx} activeSection={activeSection} />)}

        {/* Footer section */}
        <section className="w-full min-h-screen snap-start bg-[#030B20] relative z-10 flex flex-col justify-end pt-20">
          <div className="w-full"><Footer /></div>
        </section>

        {/* Side arrows */}
        {activeSection > 0 && (
          <button onClick={() => scrollToSection(activeSection - 1)} className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center text-white/30 hover:text-white/80 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none" aria-label="Previous section">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
          </button>
        )}
        {activeSection < milestones.length && (
          <button onClick={() => scrollToSection(activeSection + 1)} className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center text-white/30 hover:text-white/80 hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none" aria-label="Next section">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
          </button>
        )}

        {/* Enhancement 3: Vertical right-side section counter */}
        <AnimatePresence>
          {showTracker && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed right-4 md:right-8 bottom-28 z-30 hidden sm:flex flex-col items-center gap-1 pointer-events-none">
              <motion.span key={activeSection} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-lg font-bold tabular-nums" style={{ color: activeColorSolid, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                {String(activeSection + 1).padStart(2, "0")}
              </motion.span>
              <span className="text-[10px] text-gray-600">/</span>
              <span className="text-xs text-gray-600 tabular-nums" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                {String(milestones.length).padStart(2, "0")}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom timeline — clean minimal */}
        <AnimatePresence>
          {showTracker && (
            <motion.div
              initial={{ opacity: 0, y: 20, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 20, x: "-50%" }}
              transition={{ duration: 0.5 }}
              className="fixed bottom-8 left-1/2 z-30 flex items-center justify-between w-[88%] max-w-md px-1 select-none pointer-events-none"
            >
              {/* Thin connecting line */}
              <div className="absolute top-1/2 left-4 right-4 h-[1.5px] bg-white/10 -translate-y-1/2 z-0" />
              {/* Filled progress */}
              <div className="absolute top-1/2 left-4 right-4 h-[1.5px] -translate-y-1/2 z-0 overflow-hidden">
                <motion.div
                  className="h-full origin-left"
                  animate={{ width: `${(activeSection / (milestones.length - 1)) * 100}%` }}
                  transition={{ type: "spring", stiffness: 45, damping: 15 }}
                  style={{ backgroundColor: activeColorSolid }}
                />
              </div>

              {milestones.map((m, idx) => {
                const isVisited = idx < activeSection;
                const isActive = idx === activeSection;
                return (
                  <button key={idx} onClick={() => scrollToSection(idx)} className="relative z-10 flex flex-col items-center cursor-pointer focus:outline-none group pointer-events-auto">
                    <motion.div
                      animate={{ scale: isActive ? 1.4 : 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border transition-all duration-500"
                      style={{
                        borderColor: isActive || isVisited ? m.color : "rgba(255,255,255,0.25)",
                        backgroundColor: isActive || isVisited ? m.color : "transparent",
                        boxShadow: isActive ? `0 0 10px ${m.color}80` : "none"
                      }}
                    />
                    <span className={`mt-2.5 text-[9px] sm:text-[11px] tracking-wide transition-all duration-300 whitespace-nowrap ${isActive ? "text-white font-bold" : "text-gray-500 font-medium opacity-50 group-hover:opacity-100"}`}>
                      {m.year}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default Journey;

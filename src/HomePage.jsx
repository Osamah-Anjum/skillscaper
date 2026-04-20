import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";

export default function SkillscaperPage() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="relative bg-[#0a0a0f]">
      <Navbar />
      <StickyCanvas progress={smoothProgress} />
      <div className="h-[1200vh]" />
      <ContentSections />
    </div>
  );
}

// ==================== NAVBAR ====================
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 100], ['rgba(10, 10, 15, 0)', 'rgba(10, 10, 15, 0.95)']);
  const navBorder = useTransform(scrollY, [0, 100], ['rgba(255, 164, 0, 0)', 'rgba(255, 164, 0, 0.2)']);

  return (
    <motion.nav
      style={{
        background: navBg,
        borderBottom: navBorder
      }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/10 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <img src="/src/assests/SKSC-Favicon-512x512-Yellow.png" alt="Skillscaper" className="w-8 h-8" />
          <span className="text-xl font-semibold text-white">SKILLSCAPER</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex items-center gap-8"
        >
          {['Home', 'Assessment', 'Approach', 'Build Your Test', 'Prices', 'About'].map((item, i) => (
            <a key={i} href="#" className="text-white/70 hover:text-[#FFA400] transition-colors text-sm font-semibold relative group">
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFA400] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex items-center gap-4"
        >
          <button className="px-6 py-2 text-[#FFA400] border border-[#FFA400]/40 rounded-lg text-sm font-semibold hover:bg-[#FFA400]/10 transition-all duration-300 active:scale-95">
            Sign In
          </button>
          <button className="px-6 py-2 bg-[#FFA400] text-black rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-[#FFA400]/40 transition-all duration-300 active:scale-95">
            Get Started
          </button>
        </motion.div>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-[#FFA400] transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-[#0a0a0f]/95 backdrop-blur-md border-t border-white/10"
      >
        <div className="px-6 py-4 space-y-4">
          {['Product', 'About', 'Pricing', 'Blog'].map((item, i) => (
            <a key={i} href="#" className="block text-white/70 hover:text-[#FFA400] text-sm font-light" onClick={() => setIsOpen(false)}>
              {item}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <button className="w-full px-6 py-2 text-[#FFA400] border border-[#FFA400]/40 rounded-lg text-sm font-light">
              Sign In
            </button>
            <button className="w-full px-6 py-2 bg-[#FFA400] text-black rounded-lg font-semibold text-sm">
              Get Started
            </button>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
}

function StickyCanvas({ progress }) {
  // Layer visibility controls
  const abstractOpacity = useTransform(progress, [0, 0.2, 0.4], [1, 1, 0]);
  const abstractBlur = useTransform(progress, [0, 0.18], [0, 10]);
  const abstractBlurFilter = useTransform(abstractBlur, (value) => `blur(${value}px)`);
  
  const formationOpacity = useTransform(progress, [0.12, 0.18, 0.35, 0.42], [0, 1, 1, 0]);
  const formationY = useTransform(progress, [0.18, 0.42], [50, -50]);
  
  const emergenceOpacity = useTransform(progress, [0.35, 0.42, 0.52, 0.58], [0, 1, 1, 0]);
  const emergenceScale = useTransform(progress, [0.35, 0.52], [0.95, 1]);
  
  const immersionOpacity = useTransform(progress, [0.52, 0.58, 0.92], [0, 1, 1]);
  const immersionScale = useTransform(progress, [0.52, 0.58], [0.9, 1]);
  

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden">
      {/* Abstract Layer */}
      <motion.div
        style={{ opacity: abstractOpacity, filter: abstractBlurFilter }}
        className="absolute inset-0"
      >
        <AbstractHero />
      </motion.div>

      {/* Formation Layer */}
      <motion.div
        style={{ opacity: formationOpacity, y: formationY }}
        className="absolute inset-0"
      >
        <FormationLayer />
      </motion.div>

      {/* Emergence Layer */}
      <motion.div
        style={{ opacity: emergenceOpacity, scale: emergenceScale }}
        className="absolute inset-0"
      >
        <EmergenceLayer />
      </motion.div>

      {/* Immersion Layer */}
      <motion.div
        style={{ opacity: immersionOpacity, scale: immersionScale }}
        className="absolute inset-0"
      >
        <ImmersionLayer />
      </motion.div>
    </div>
  );
}

// ==================== ABSTRACT HERO ====================
function AbstractHero() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f] overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FFA400" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFA400]/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FFA400]/10 rounded-full blur-3xl"
      />

      {/* Floating Geometric Shapes with Enhanced Styling */}
      <motion.div
        animate={{ y: [-15, 15, -15], rotate: [0, 5, 0], x: [-5, 5, -5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-48 h-48 border-2 border-[#FFA400]/30 rounded-3xl backdrop-blur-sm"
      />
      
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -5, 0], x: [5, -5, 5] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-1/3 right-1/4 w-40 h-40 border-2 border-[#FFA400]/25 rounded-2xl backdrop-blur-sm"
      />

      <motion.div
        animate={{ y: [-8, 8, -8], x: [8, -8, 8] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-1/3 w-32 h-32 border border-[#FFA400]/20 rounded-full backdrop-blur-sm"
      />

      {/* Enhanced Human Silhouette */}
      <svg width="200" height="420" viewBox="0 0 200 420" className="opacity-30 relative z-10">
        <defs>
          <linearGradient id="silhouetteGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFA400" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFA400" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          d="M 100 40 Q 115 40 115 55 Q 115 75 100 75 Q 85 75 85 55 Q 85 40 100 40 M 100 75 L 100 220 M 100 130 L 55 185 M 100 130 L 145 185 M 100 220 L 65 360 M 100 220 L 135 360"
          stroke="url(#silhouetteGradient)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Enhanced Non-linear Path Visualization */}
      <div className="absolute inset-0 flex items-center justify-center px-8">
        <svg viewBox="0 0 600 300" className="w-full max-w-4xl h-auto" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFA400" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#FFA400" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFA400" stopOpacity="0.3" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Linear Path (Background) */}
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.3 }}
            d="M 50 150 L 550 150"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="8 4"
          />

          {/* Non-linear Path (Main) */}
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 0.6 }}
            d="M 50 150 Q 150 80 250 150 T 450 100 Q 500 130 550 150"
            stroke="url(#pathGradient)"
            strokeWidth="4"
            fill="none"
            filter="url(#glow)"
            strokeLinecap="round"
          />

          {/* Animated Flowing Particles */}
          {[0, 0.33, 0.66].map((offset, idx) => (
            <motion.circle
              key={`particle-${idx}`}
              cx="50"
              cy="150"
              r="3"
              fill="#FFA400"
              opacity="0.8"
              animate={{
                offsetDistance: ['0%', '100%'],
              }}
              transition={{
                duration: 3,
                delay: 0.6 + offset * 1,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                offsetPath: 'path("M 50 150 Q 150 80 250 150 T 450 100 Q 500 130 550 150")'
              }}
            />
          ))}

          {/* Node Points */}
          {[
            { cx: 50, cy: 150, label: 'Start' },
            { cx: 250, cy: 150, label: 'Adapt' },
            { cx: 450, cy: 100, label: 'Evolve' },
            { cx: 550, cy: 150, label: 'End' }
          ].map((node, i) => (
            <g key={`node-${i}`}>
              <motion.circle
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 + i * 0.15 }}
                cx={node.cx}
                cy={node.cy}
                r="10"
                fill={i === 1 || i === 2 ? "#FFA400" : "white"}
                opacity={i === 0 || i === 3 ? "1" : "0.9"}
                filter="url(#glow)"
              />
              <motion.circle
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.3 }}
                transition={{ duration: 0.6, delay: 1.2 + i * 0.15 }}
                cx={node.cx}
                cy={node.cy}
                r="20"
                fill={i === 1 || i === 2 ? "#FFA400" : "white"}
                opacity="0"
              />
              <motion.text
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 + i * 0.15 }}
                x={node.cx}
                y={node.cy + 30}
                textAnchor="middle"
                fill="#FFA400"
                fontSize="12"
                fontWeight="500"
              >
                {node.label}
              </motion.text>
            </g>
          ))}
        </svg>
      </div>

      {/* Hero Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-white mb-6 leading-[1.2]">
            Reduce hiring risk<br />
            <span className="text-[#FFA400]">before your new hire even starts</span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-lg md:text-xl text-white/70 font-light max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            Skillscaper helps organisations assess and develop the capabilities that matter most in their real environment. Through immersive, context-based assessments and training experiences, we reveal not just what people know, but how effectively they are likely to perform.
          </motion.p>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-7 h-12 border-2 border-[#FFA400]/60 rounded-full flex items-start justify-center p-2.5 backdrop-blur-sm hover:border-[#FFA400] transition-colors cursor-pointer">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-[#FFA400] rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}

// ==================== FORMATION LAYER ====================
function FormationLayer() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#16213e] to-[#0a0a0f] overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full">
          <defs>
            <pattern id="gridFormation" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#FFA400" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridFormation)" />
        </svg>
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#FFA400]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-[#FFA400]/15 rounded-full blur-3xl"
      />

      {/* Wireframe Cards Forming with Enhanced Styling */}
      <div className="relative max-w-7xl w-full px-8 z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6, rotate: -8, y: 40 }}
              animate={{ opacity: 0.7, scale: 1, rotate: 0, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: "easeOut" }}
              whileHover={{ scale: 1.05, opacity: 0.9 }}
              className="group relative aspect-square bg-gradient-to-br from-white/8 to-white/3 border border-[#FFA400]/30 rounded-2xl backdrop-blur-md overflow-hidden cursor-pointer"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFA400]/0 to-[#FFA400]/0 group-hover:from-[#FFA400]/10 group-hover:to-[#FFA400]/5 transition-all duration-300" />
              
              {/* Card Content */}
              <div className="p-6 h-full flex flex-col justify-between relative z-10">
                {/* Header */}
                <div className="space-y-3">
                  <motion.div
                    animate={{ width: ['60%', '80%', '60%'] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                    className="h-3 bg-gradient-to-r from-[#FFA400]/60 to-[#FFA400]/20 rounded-full"
                  />
                  <motion.div
                    animate={{ width: ['40%', '55%', '40%'] }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.2 + 0.5 }}
                    className="h-2 bg-gradient-to-r from-[#FFA400]/40 to-[#FFA400]/10 rounded-full"
                  />
                </div>

                {/* Icon Area */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
                  className="h-20 bg-gradient-to-br from-[#FFA400]/20 to-[#FFA400]/5 rounded-xl border border-[#FFA400]/20 flex items-center justify-center"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFA400]/40 to-[#FFA400]/20" />
                </motion.div>
              </div>

              {/* Border Glow on Hover */}
              <div className="absolute inset-0 rounded-2xl border border-[#FFA400]/0 group-hover:border-[#FFA400]/50 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Connecting Lines with Animation */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-5">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFA400" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFA400" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFA400" stopOpacity="0" />
          </linearGradient>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal Lines */}
        <motion.line
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          x1="15%" y1="35%" x2="85%" y2="35%"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          strokeDasharray="6 4"
          filter="url(#lineGlow)"
        />
        <motion.line
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.7 }}
          x1="15%" y1="65%" x2="85%" y2="65%"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          strokeDasharray="6 4"
          filter="url(#lineGlow)"
        />

        {/* Vertical Connecting Lines */}
        <motion.line
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          x1="33%" y1="35%" x2="33%" y2="65%"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          filter="url(#lineGlow)"
        />
        <motion.line
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.1 }}
          x1="50%" y1="35%" x2="50%" y2="65%"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          filter="url(#lineGlow)"
        />
        <motion.line
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          x1="67%" y1="35%" x2="67%" y2="65%"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          filter="url(#lineGlow)"
        />
      </svg>

      {/* Text Overlay with Enhanced Styling */}
      <div className="absolute bottom-0 left-0 right-0 text-center px-6 py-20 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent z-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight"
        >
          Evaluating Skills,<br />
          <span className="text-[#FFA400] font-extralight">In Their Context</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          Skillscaper is the only company that focuses on this crucial dimension of professional skills — assessing not just knowledge, but real-world application and performance.Just because someone has superior knowledge doesn't mean they know how to use it effectively, nor are they necessarily the most suitable person for the company and structure they join. Efficacy comes from another level of mastery.
        </motion.p>
      </div>
    </div>
  );
}

// ==================== EMERGENCE LAYER ====================
function EmergenceLayer() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#1e3a5f] to-[#0a0a0f] overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-4">
        <svg className="w-full h-full">
          <defs>
            <pattern id="gridEmergence" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#FFA400" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridEmergence)" />
        </svg>
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.12, 0.25, 0.12] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#FFA400]/25 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#FFA400]/20 rounded-full blur-3xl"
      />

      {/* Emerging Human Form with Enhanced Styling */}
      <div className="relative z-10">
        {/* Blurred silhouette with gradient */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="w-80 h-[480px] bg-gradient-to-b from-[#FFA400]/25 via-[#FFA400]/15 to-[#FFA400]/5 rounded-[45%] blur-[70px]"
        />

        {/* Enhanced UI Overlay Cards */}
        <motion.div
          initial={{ opacity: 0, x: 60, y: -30 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="absolute top-12 -right-48 w-64 bg-gradient-to-br from-white/12 to-white/5 backdrop-blur-xl border border-[#FFA400]/40 rounded-2xl p-6 shadow-2xl hover:shadow-[#FFA400]/20 transition-all duration-300"
        >
          {/* Card Header */}
          <div className="flex items-center gap-4 mb-5">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-10 h-10 bg-gradient-to-br from-[#FFA400]/60 to-[#ff8a00]/40 rounded-lg shadow-lg shadow-[#FFA400]/30"
            />
            <div className="flex-1">
              <motion.div
                animate={{ width: ['70%', '85%', '70%'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-2.5 bg-gradient-to-r from-[#FFA400]/50 to-[#FFA400]/20 rounded-full mb-2"
              />
              <motion.div
                animate={{ width: ['50%', '65%', '50%'] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.3 }}
                className="h-2 bg-gradient-to-r from-[#FFA400]/30 to-[#FFA400]/10 rounded-full"
              />
            </div>
          </div>

          {/* Card Content */}
          <div className="space-y-3">
            <motion.div
              animate={{ width: ['100%', '95%', '100%'] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: 0.5 }}
              className="h-2 bg-gradient-to-r from-white/30 to-white/10 rounded-full"
            />
            <motion.div
              animate={{ width: ['90%', '100%', '90%'] }}
              transition={{ duration: 3.3, repeat: Infinity, delay: 0.7 }}
              className="h-2 bg-gradient-to-r from-white/25 to-white/5 rounded-full"
            />
            <motion.div
              animate={{ width: ['75%', '85%', '75%'] }}
              transition={{ duration: 3.4, repeat: Infinity, delay: 0.9 }}
              className="h-2 bg-gradient-to-r from-white/20 to-white/5 rounded-full"
            />
          </div>

          {/* Card Footer */}
          <div className="mt-6 pt-5 border-t border-[#FFA400]/20">
            <div className="flex gap-2">
              <motion.div
                animate={{ width: ['60%', '75%', '60%'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex-1 h-8 bg-gradient-to-r from-[#FFA400]/50 to-[#ff8a00]/30 rounded-lg shadow-lg shadow-[#FFA400]/20"
              />
              <div className="w-8 h-8 bg-white/10 rounded-lg border border-white/20" />
            </div>
          </div>
        </motion.div>

        {/* Second Enhanced UI Card */}
        <motion.div
          initial={{ opacity: 0, x: -60, y: 30 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05, y: 5 }}
          className="absolute bottom-16 -left-48 w-64 bg-gradient-to-br from-white/12 to-white/5 backdrop-blur-xl border border-[#FFA400]/40 rounded-2xl p-6 shadow-2xl hover:shadow-[#FFA400]/20 transition-all duration-300"
        >
          {/* Card Header */}
          <div className="mb-5">
            <motion.div
              animate={{ width: ['75%', '90%', '75%'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="h-3 bg-gradient-to-r from-[#FFA400]/50 to-[#FFA400]/20 rounded-full mb-3"
            />
            <motion.div
              animate={{ width: ['55%', '70%', '55%'] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.3 }}
              className="h-2 bg-gradient-to-r from-[#FFA400]/30 to-[#FFA400]/10 rounded-full"
            />
          </div>

          {/* Grid Items */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                className="aspect-square bg-gradient-to-br from-[#FFA400]/30 to-[#ff8a00]/15 rounded-xl border border-[#FFA400]/30 shadow-lg shadow-[#FFA400]/10"
              />
            ))}
          </div>

          {/* Card Footer */}
          <div className="pt-4 border-t border-[#FFA400]/20">
            <div className="flex items-center justify-between">
              <motion.div
                animate={{ width: ['50%', '65%', '50%'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-2 bg-gradient-to-r from-white/30 to-white/10 rounded-full"
              />
              <motion.div
                animate={{ width: ['35%', '50%', '35%'] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: 0.3 }}
                className="h-2 bg-gradient-to-r from-[#FFA400]/50 to-[#FFA400]/20 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Accent Elements */}
      <motion.div
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-24 h-24 border border-[#FFA400]/20 rounded-full opacity-30"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 left-1/4 w-32 h-32 border-2 border-[#FFA400]/15 rounded-3xl opacity-20"
      />

      {/* Content Section */}
      <div className="absolute top-20 left-0 right-0 text-center px-6 z-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight"
        >
          Unveiling<br />
          <span className="text-[#FFA400] font-extralight">Hidden Potential</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/75 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
        >
          Just because someone has superior knowledge doesn't mean they know how to use it effectively. Our assessments reveal not just what candidates know, but how they'll actually perform in your organization.
        </motion.p>
      </div>
    </div>
  );
}

// ==================== IMMERSION LAYER ====================
function ImmersionLayer() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-3">
        <svg className="w-full h-full">
          <defs>
            <pattern id="gridImmersion" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#FFA400" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridImmersion)" />
        </svg>
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#FFA400]/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.12, 0.25, 0.12] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-[#FFA400]/25 rounded-full blur-3xl"
      />

      {/* Professional Environment Container */}
      <div className="relative z-10 max-w-7xl w-full px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Main Figure with Enhanced Styling */}
          <div className="relative h-[400px] flex items-center justify-center">
            {/* Main Figure - Sharp and Defined */}
            <div
              className="w-80 h-[400px] bg-gradient-to-br from-[#FFA400]/40 via-[#ff8a00]/25 to-[#FFA400]/10 rounded-3xl relative overflow-hidden border border-[#FFA400]/30 shadow-2xl shadow-[#FFA400]/20"
              style={{
                boxShadow: '0 30px 80px -15px rgba(255, 164, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
              }}
            >
              {/* Simulated depth layers */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Animated accent lines */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FFA400]/50 to-transparent"
              />
              <motion.div
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FFA400]/40 to-transparent"
              />
            </div>

            {/* Floating Accent Elements */}
            <motion.div
              animate={{ y: [-15, 15, -15], x: [-10, 10, -10] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -right-20 w-32 h-32 border-2 border-[#FFA400]/20 rounded-2xl opacity-40"
            />
            <motion.div
              animate={{ y: [15, -15, 15], x: [10, -10, 10] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -left-16 w-24 h-24 border border-[#FFA400]/15 rounded-full opacity-30"
            />
          </div>

          {/* Right Side - YouTube Video and Content */}
          <div className="space-y-4">
            {/* Video Container */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-[#FFA400]/40 shadow-2xl shadow-[#FFA400]/20 bg-black/40 backdrop-blur-sm group cursor-pointer">
              {/* YouTube Embed */}
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/OD9KXnKi94Y?autoplay=0&controls=1"
                title="Skillscaper - Context-Based Assessment Platform"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Content Section */}
            <div className="space-y-3">
              <div>
                <h2 className="text-3xl md:text-4xl font-light text-white mb-2 leading-tight">
                  Context-Based<br />
                  <span className="text-[#FFA400] font-extralight">Assessment</span>
                </h2>
              </div>

              <p className="text-white/80 text-base leading-relaxed">
                Real-world scenario simulations that adapt to candidate behavior in real-time.
              </p>

              {/* Feature List */}
              <div className="space-y-2 pt-2">
                {[
                  'Adaptive difficulty levels',
                  'Comprehensive analytics'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFA400]" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-3 px-6 py-2 bg-gradient-to-r from-[#FFA400] to-[#ff8a00] text-black rounded-lg font-semibold text-sm hover:shadow-2xl hover:shadow-[#FFA400]/40 transition-all duration-300 active:scale-95"
              >
                Watch Demo
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Text Section */}
      <div className="absolute bottom-0 left-0 right-0 text-center px-6 py-8 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent z-20">
        <p className="text-white/70 text-base max-w-3xl mx-auto leading-relaxed">
          Immersive assessments that reveal true capability and predict real-world performance.
        </p>
      </div>
    </div>
  );
}

// ==================== CONTENT SECTIONS ====================
function ContentSections() {
  return (
    <div className="relative bg-[#0a0a0f] text-white">
      {/* Value Proposition */}
      <section className="min-h-screen flex items-center justify-center px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl w-full"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-extralight leading-[1.1] mb-10">
                Skillscaper helps organisations assess and develop the{" "}
                <span className="text-[#FFA400]">capabilities that matter most</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/60 leading-relaxed mb-12 max-w-4xl">
                Through immersive, context-based assessments and training experiences, we reveal not just what people know, 
                but how effectively they are likely to perform — before day one, and beyond.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-[#FFA400] text-black rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#FFA400]/30 transition-all duration-300 active:scale-95"
              >
                Explore Assessments
              </motion.button>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden border border-[#FFA400]/20 bg-gradient-to-br from-[#FFA400]/10 to-transparent p-8"
            >
              <img
                src="/src/assests/1 Concept.png"
                alt="Skillscaper Concept"
                className="w-full h-full object-cover rounded-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Non-Linear Approach */}
      <section className="min-h-screen flex items-center justify-center px-6 py-32 bg-gradient-to-b from-[#0a0a0f] to-[#16213e]">
        <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-2xl overflow-hidden border border-[#FFA400]/20 bg-gradient-to-br from-[#FFA400]/10 to-transparent p-8"
          >
            <img
              src="/src/assests/TACLE Game 1.png"
              alt="TACLE Game Assessment"
              className="w-full h-full object-cover rounded-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-5xl md:text-6xl font-light mb-8 leading-tight">
              Traditional assessments follow a <span className="text-[#FFA400]">linear path</span>
            </h3>
            <p className="text-xl text-white/70 leading-relaxed mb-6">
              Skillscaper breaks this mold by offering non-linear assessments that mirror 
              the dynamic nature of actual tasks.
            </p>
            <p className="text-lg text-white/50 leading-relaxed">
              This is the key to obtaining an accurate representation of a candidate's abilities 
              and their capacity to handle dynamic situations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cross-Sector Talent */}
      <section className="min-h-screen flex items-center justify-center px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl w-full"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden border border-[#FFA400]/20 bg-gradient-to-br from-[#FFA400]/10 to-transparent p-8"
            >
              <img
                src="/src/assests/SKSC-Favicon-512x512-Yellow.png"
                alt="Skillscaper Logo"
                className="w-full h-full object-contain"
              />
            </motion.div>

            <div className="text-left">
              <h3 className="text-6xl md:text-7xl font-extralight mb-8 leading-tight">
                Discover Talents,<br />
                <span className="text-[#FFA400]">From Any Background</span>
              </h3>
              <p className="text-2xl text-white/60 mb-8">
                Our platform identifies high-potential candidates regardless of their previous industry or experience level.
              </p>
              <p className="text-lg text-white/50 leading-relaxed mb-12">
                We focus on assessing core competencies and learning potential rather than traditional credentials.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-[#FFA400]/10 border border-[#FFA400]/40 text-[#FFA400] rounded-xl font-semibold text-lg hover:bg-[#FFA400]/20 transition-all duration-300"
              >
                View All Assessments
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="text-center lg:text-left">
            <h4 className="text-4xl md:text-5xl font-light mb-4">
              Ready to transform your hiring?
            </h4>
            <p className="text-xl text-white/50">
              Experience context-based assessment today.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-[#FFA400] text-black rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#FFA400]/40 transition-all duration-300 active:scale-95"
          >
            Get Started
          </motion.button>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="px-6 py-32 bg-gradient-to-b from-[#0a0a0f] to-[#16213e] border-t border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-light mb-6 leading-tight">
              Get in <span className="text-[#FFA400]">Touch</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Have questions about our platform? Our team is here to help you discover how Skillscaper can transform your hiring process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: '📧',
                title: 'Email',
                description: 'Send us a message',
                contact: 'hello@skillscaper.com'
              },
              {
                icon: '📞',
                title: 'Phone',
                description: 'Call our team',
                contact: '+1 (555) 123-4567'
              },
              {
                icon: '📍',
                title: 'Office',
                description: 'Visit us',
                contact: 'San Francisco, CA'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-white/8 to-white/3 border border-[#FFA400]/20 hover:border-[#FFA400]/40 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-light text-white mb-2">{item.title}</h3>
                <p className="text-white/60 mb-4">{item.description}</p>
                <p className="text-[#FFA400] font-semibold">{item.contact}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-gradient-to-r from-[#FFA400] to-[#ff8a00] text-black rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#FFA400]/40 transition-all duration-300"
            >
              Schedule a Demo
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-16 bg-[#0a0a0f] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-light text-white mb-4">Skillscaper</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Transforming hiring through context-based assessments and immersive learning experiences.
              </p>
            </motion.div>

            {/* Product */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Assessments</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Training</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Analytics</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Pricing</a></li>
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">About</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Blog</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Careers</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Contact</a></li>
              </ul>
            </motion.div>

            {/* Legal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Cookie Policy</a></li>
                <li><a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors text-sm">Security</a></li>
              </ul>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-white/50 text-sm">
                © 2024 Skillscaper. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors">
                  <span className="text-sm">Twitter</span>
                </a>
                <a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors">
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a href="#" className="text-white/60 hover:text-[#FFA400] transition-colors">
                  <span className="text-sm">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

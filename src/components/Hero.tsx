import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="noise-bg absolute inset-0 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.1] mb-6">
            Where <span className="relative inline-block">
              Bioactives
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 1 }}
                className="absolute -bottom-2 left-0 h-1 bg-jade/50"
              />
            </span> Redefine Your Skin.
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-lg mb-10 font-body leading-relaxed">
            Clinically formulated. Dermatologist validated. Results you can measure. Experience the future of bioactive skincare.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-jade text-obsidian font-bold hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,255,156,0.3)]">
              Explore Products
            </button>
            <button className="px-8 py-4 border border-white/20 text-ivory font-bold hover:border-jade hover:text-jade transition-all duration-300">
              Our Science
            </button>
          </div>
        </motion.div>

        <div className="relative flex justify-center items-center h-[400px] md:h-[600px]">
          {/* Animated DNA Helix (SVG/CSS) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <svg viewBox="0 0 200 400" className="w-full h-full max-w-[300px] opacity-80">
              <defs>
                <linearGradient id="jadeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00FF9C" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#00FF9C" stopOpacity="1" />
                  <stop offset="100%" stopColor="#00FF9C" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* DNA Strands */}
              {[...Array(12)].map((_, i) => (
                <motion.g key={i}
                  animate={{ 
                    y: [0, -10, 0],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: i * 0.2,
                    ease: "easeInOut"
                  }}
                >
                  <line 
                    x1={50 + Math.sin(i * 0.5) * 30} 
                    y1={40 + i * 30} 
                    x2={150 - Math.sin(i * 0.5) * 30} 
                    y2={40 + i * 30} 
                    stroke="url(#jadeGradient)" 
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <circle 
                    cx={50 + Math.sin(i * 0.5) * 30} 
                    cy={40 + i * 30} 
                    r="4" 
                    fill="#00FF9C" 
                    filter="url(#glow)"
                  />
                  <circle 
                    cx={150 - Math.sin(i * 0.5) * 30} 
                    cy={40 + i * 30} 
                    r="4" 
                    fill="#F5F0E8" 
                    opacity="0.8"
                  />
                </motion.g>
              ))}
            </svg>
          </motion.div>
          
          {/* Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-jade/10 rounded-full blur-[100px] -z-10" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-jade to-transparent" />
      </motion.div>
    </section>
  );
}

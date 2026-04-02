import { motion } from 'motion/react';
import { Zap, Shield, Droplets } from 'lucide-react';

export default function Science() {
  const pillars = [
    {
      icon: <Zap size={24} />,
      title: "Peptide Complexes",
      desc: "Engineered chains that trigger natural collagen synthesis and cellular repair."
    },
    {
      icon: <Shield size={24} />,
      title: "Encapsulated Retinol",
      desc: "Time-released delivery system for maximum renewal with zero irritation."
    },
    {
      icon: <Droplets size={24} />,
      title: "Hyaluronic Trifecta",
      desc: "Three distinct molecular weights for multi-depth hydration and barrier support."
    }
  ];

  return (
    <section id="science" className="py-24 bg-obsidian-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-display mb-8 leading-tight">
            Not Just Skincare.<br />
            <span className="text-jade">Bioactive Delivery.</span>
          </h2>
          
          <div className="space-y-10">
            {pillars.map((pillar, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-jade/10 text-jade flex items-center justify-center rounded-full border border-jade/20">
                  {pillar.icon}
                </div>
                <div>
                  <h4 className="text-xl font-display mb-2">{pillar.title}</h4>
                  <p className="text-muted text-sm leading-relaxed max-w-md">{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="mt-12 px-8 py-4 border border-white/20 text-ivory font-bold hover:border-jade hover:text-jade transition-all duration-300">
            Read Our Research
          </button>
        </div>

        <div className="relative aspect-square flex items-center justify-center">
          {/* Molecular Diagram Animation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="w-full h-full max-w-[500px]">
              <defs>
                <filter id="glow-lg">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Connection Lines */}
              <motion.g
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <line x1="200" y1="200" x2="100" y2="100" stroke="#00FF9C" strokeWidth="1" />
                <line x1="200" y1="200" x2="300" y2="100" stroke="#00FF9C" strokeWidth="1" />
                <line x1="200" y1="200" x2="200" y2="350" stroke="#00FF9C" strokeWidth="1" />
                <line x1="100" y1="100" x2="50" y2="200" stroke="#00FF9C" strokeWidth="1" />
                <line x1="300" y1="100" x2="350" y2="200" stroke="#00FF9C" strokeWidth="1" />
              </motion.g>

              {/* Nodes */}
              {[
                { x: 200, y: 200, r: 12, delay: 0 },
                { x: 100, y: 100, r: 8, delay: 0.5 },
                { x: 300, y: 100, r: 8, delay: 1 },
                { x: 200, y: 350, r: 10, delay: 1.5 },
                { x: 50, y: 200, r: 6, delay: 2 },
                { x: 350, y: 200, r: 6, delay: 2.5 },
              ].map((node, i) => (
                <motion.circle
                  key={i}
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill="#00FF9C"
                  filter="url(#glow-lg)"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: node.delay 
                  }}
                />
              ))}
            </svg>
          </div>
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,156,0.05)_0%,transparent_70%)]" />
        </div>
      </div>
    </section>
  );
}

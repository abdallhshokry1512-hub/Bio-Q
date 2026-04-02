import { motion } from 'motion/react';

export default function About() {
  const stats = [
    { label: "Active Compounds", value: 12 },
    { label: "Clinical Trials", value: 3 },
    { label: "Satisfaction Rate", value: 98, suffix: "%" },
    { label: "Pharmacists", value: 5 }
  ];

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-obsidian-light border border-white/5 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=800" 
                alt="Laboratory" 
                className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-2/3 p-10 bg-jade text-obsidian">
              <p className="text-2xl md:text-3xl font-display italic leading-tight">
                "We didn't want to create more skincare. We wanted to create better skin."
              </p>
            </div>
          </motion.div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-jade" />
              <span className="text-jade uppercase tracking-[0.3em] text-xs font-bold">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display mb-8">Clinical Roots.</h2>
            <div className="space-y-6 text-muted leading-relaxed">
              <p>
                Founded by a team of pharmaceutical scientists in Egypt, Bio Q was born from a simple observation: the gap between clinical efficacy and sensory luxury was too wide.
              </p>
              <p>
                We spent three years in the lab perfecting our bioactive delivery systems, ensuring that every peptide, antioxidant, and lipid reaches the skin layer where it can perform best.
              </p>
              <p>
                Today, we continue to push the boundaries of cosmeceutical science, validating every formula through rigorous clinical trials and dermatologist oversight.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 pt-12 border-t border-white/5">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-jade mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

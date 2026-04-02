import { motion } from 'motion/react';
import { Beaker, Leaf, Award, Microscope } from 'lucide-react';

export default function TrustBar() {
  const items = [
    { icon: <Beaker size={20} />, label: "Clinically Tested", desc: "Formulas proven by data" },
    { icon: <Leaf size={20} />, label: "Clean Bioactives", desc: "No harmful synthetics" },
    { icon: <Award size={20} />, label: "Derm Approved", desc: "Validated by experts" },
    { icon: <Microscope size={20} />, label: "Peer Reviewed", desc: "Science-first approach" },
  ];

  return (
    <section className="bg-obsidian-light border-y border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 group"
            >
              <div className="p-3 bg-white/5 text-jade rounded-lg group-hover:bg-jade group-hover:text-obsidian transition-all duration-300">
                {item.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-ivory mb-1">{item.label}</h4>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </div>
              {i < items.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-white/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

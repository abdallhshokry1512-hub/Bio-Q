import { motion } from 'motion/react';

export default function Ingredients() {
  const ingredients = [
    { name: "Bakuchiol", front: "Plant-based Retinol", back: "Gentle cell turnover without the sensitivity of traditional retinol." },
    { name: "Niacinamide", front: "Vitamin B3", back: "Refines pores, balances oil, and strengthens the skin barrier." },
    { name: "Ceramides", front: "Lipid Complex", back: "Essential fats that lock in moisture and protect against environmental stress." },
    { name: "Tranexamic Acid", front: "Brightening Agent", back: "Targets stubborn hyperpigmentation and dark spots effectively." },
    { name: "CoQ10", front: "Antioxidant", back: "Energizes skin cells to repair damage and reduce fine lines." },
    { name: "Squalane", front: "Weightless Hydrator", back: "Mimics skin's natural oils for deep, non-greasy moisture." }
  ];

  return (
    <section id="ingredients" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-display mb-6">Every Molecule Has a Purpose.</h2>
          <p className="text-muted max-w-2xl mx-auto">
            We believe in radical transparency. No fillers, no fluff—just high-performance bioactives in their most effective concentrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ingredients.map((ing, i) => (
            <div key={i} className="group h-64 [perspective:1000px]">
              <motion.div 
                className="relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
              >
                {/* Front */}
                <div className="absolute inset-0 bg-obsidian-light border border-white/5 p-8 flex flex-col justify-center items-center text-center [backface-visibility:hidden]">
                  <div className="w-12 h-12 border border-jade/30 rounded-full flex items-center justify-center mb-6 text-jade font-display italic">
                    {ing.name[0]}
                  </div>
                  <h3 className="text-2xl font-display mb-2">{ing.name}</h3>
                  <p className="text-xs text-jade uppercase tracking-widest">{ing.front}</p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 h-full w-full bg-jade p-8 flex flex-col justify-center items-center text-center text-obsidian [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <h3 className="text-xl font-bold mb-4">{ing.name}</h3>
                  <p className="text-sm font-medium leading-relaxed">{ing.back}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="mt-20 py-8 border-y border-white/5 flex flex-wrap justify-center gap-x-12 gap-y-6 text-[10px] uppercase tracking-[0.4em] text-muted font-bold text-center">
          <span>No Parabens</span>
          <span>No Sulfates</span>
          <span>No Synthetic Fragrance</span>
          <span>No Compromise</span>
        </div>
      </div>
    </section>
  );
}

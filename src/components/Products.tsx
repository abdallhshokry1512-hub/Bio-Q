import { motion } from 'motion/react';
import { Star, ShoppingCart } from 'lucide-react';

export default function Products() {
  const products = [
    {
      name: "BioQ Peptide Serum",
      benefit: "Visible firmness & collagen support",
      price: "$85",
      color: "from-jade/20 to-transparent"
    },
    {
      name: "BioQ Retinol Complex",
      benefit: "Controlled-release cell renewal",
      price: "$92",
      color: "from-blue-500/10 to-transparent"
    },
    {
      name: "BioQ Hyaluron Barrier",
      benefit: "Multi-layer hydration lock",
      price: "$78",
      color: "from-ivory/10 to-transparent"
    },
    {
      name: "BioQ Vitamin C Drops",
      benefit: "Advanced antioxidant brightening",
      price: "$88",
      color: "from-yellow-500/10 to-transparent"
    }
  ];

  return (
    <section id="products" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-jade" />
              <span className="text-jade uppercase tracking-[0.3em] text-xs font-bold">Precision Formulas</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display">Targeted Results.</h2>
          </div>
          <p className="text-muted max-w-sm text-sm leading-relaxed">
            Each formula is engineered with high-potency bioactives to address specific skin concerns at a molecular level.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-obsidian-light border border-white/5 p-8 hover:border-jade/30 transition-all duration-500"
            >
              {/* Image Placeholder */}
              <div className={`aspect-square mb-8 relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${product.color}`}>
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-32 h-48 bg-white/5 border border-white/10 rounded-sm shadow-2xl relative z-10"
                >
                  <div className="absolute top-4 left-4 w-8 h-1 bg-jade/30" />
                </motion.div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,156,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3 className="text-xl font-display mb-2 group-hover:text-jade transition-colors">{product.name}</h3>
              <p className="text-xs text-muted mb-6">{product.benefit}</p>
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-jade text-jade" />
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-display font-bold">{product.price}</span>
                <button className="p-3 bg-white/5 text-ivory hover:bg-jade hover:text-obsidian transition-all duration-300 rounded-full">
                  <ShoppingCart size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

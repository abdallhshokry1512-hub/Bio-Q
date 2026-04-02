import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Elena R.",
      type: "Combination Skin",
      quote: "After 4 weeks of the Peptide Serum, my dermatologist noticed visible firmness improvement. It's unlike anything I've used."
    },
    {
      name: "Marcus T.",
      type: "Sensitive Skin",
      quote: "I've tried luxury brands at 3x the price — Bio Q outperformed them all. The science is evident in the results."
    },
    {
      name: "Sarah J.",
      type: "Dry Skin",
      quote: "The Retinol Complex is the first retinol I've used without redness or peeling. Truly a game-changer for my routine."
    },
    {
      name: "David K.",
      type: "Oily Skin",
      quote: "Transparent ingredients, real science. Finally a brand I trust. My skin texture has never been smoother."
    },
    {
      name: "Mila V.",
      type: "Mature Skin",
      quote: "My skin barrier has never felt this balanced. The Barrier Cream is life-changing for anyone with reactive skin."
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-obsidian-light relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="flex justify-center mb-12">
          <div className="p-4 bg-jade/10 text-jade rounded-full">
            <Quote size={32} />
          </div>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-display mb-16">Real Skin. Real Results.</h2>

        <div className="relative h-[300px] md:h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <p className="text-xl md:text-3xl font-display italic leading-relaxed mb-8 text-ivory">
                "{testimonials[current].quote}"
              </p>
              <div>
                <h4 className="text-lg font-bold text-jade">{testimonials[current].name}</h4>
                <p className="text-xs text-muted uppercase tracking-widest mt-1">{testimonials[current].type}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-8 mt-12">
          <button onClick={prev} className="p-2 text-muted hover:text-jade transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-jade w-6' : 'bg-white/20'}`}
              />
            ))}
          </div>
          <button onClick={next} className="p-2 text-muted hover:text-jade transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-jade/5 blur-[100px] rounded-full" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-jade/5 blur-[100px] rounded-full" />
    </section>
  );
}

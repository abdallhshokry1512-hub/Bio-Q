import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function LeadGen() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative bg-obsidian-light border border-jade/20 p-12 md:p-20 text-center overflow-hidden">
          {/* Gradient Glow Background */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-jade/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-display mb-6">Get Your Personalized Skin Protocol.</h2>
            <p className="text-muted text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Answer 3 questions. Get a science-backed routine built for your skin's unique molecular needs.
            </p>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto"
                >
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow bg-white/5 border border-white/10 px-6 py-4 text-ivory focus:outline-none focus:border-jade transition-colors"
                  />
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-jade text-obsidian font-bold hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Get My Protocol <Send size={18} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 text-jade"
                >
                  <CheckCircle2 size={48} />
                  <h3 className="text-2xl font-display">Protocol Sent to Your Inbox.</h3>
                  <p className="text-muted text-sm">Check your email to start your journey.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 pt-12 border-t border-white/5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted font-bold mb-4">
                Join 14,000+ skin-conscious subscribers. No spam. Just science.
              </p>
              <div className="flex items-center justify-center gap-2 text-muted/50 text-[10px]">
                <div className="w-3 h-3 border border-current rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-current rounded-full" />
                </div>
                Your data is safe with us. Encrypted & Private.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

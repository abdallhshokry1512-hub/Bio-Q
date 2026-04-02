import { Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#08080E] pt-24 pb-12 border-t border-jade/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <a href="#home" className="flex items-center gap-2 mb-6 group">
              <div className="w-2 h-2 bg-jade rounded-full group-hover:scale-150 transition-transform duration-300 shadow-[0_0_8px_#00FF9C]" />
              <span className="font-display text-2xl font-bold tracking-[0.2em] text-ivory">BIO Q</span>
            </a>
            <p className="text-muted text-sm leading-relaxed mb-8">
              Science-backed cosmeceuticals engineered for visible results. Formulated in Egypt, tested globally.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-muted hover:bg-jade hover:text-obsidian transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-muted hover:bg-jade hover:text-obsidian transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-muted hover:bg-jade hover:text-obsidian transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-ivory mb-8">Shop</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><a href="#" className="hover:text-jade transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Serums</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Moisturizers</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Kits & Bundles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-ivory mb-8">Science</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><a href="#" className="hover:text-jade transition-colors">Our Research</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Clinical Trials</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Ingredient Glossary</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Dermatologist Network</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-ivory mb-8">Support</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><a href="#" className="hover:text-jade transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-jade transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-muted font-bold">
            © 2026 BIO Q. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] uppercase tracking-widest text-muted font-bold">
            FORMULATED IN EGYPT. TESTED GLOBALLY.
          </p>
        </div>
      </div>
    </footer>
  );
}

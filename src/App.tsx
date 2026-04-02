/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Products from './components/Products';
import Science from './components/Science';
import Ingredients from './components/Ingredients';
import Testimonials from './components/Testimonials';
import About from './components/About';
import LeadGen from './components/LeadGen';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian selection:bg-jade selection:text-obsidian">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <Science />
        <Ingredients />
        <Testimonials />
        <About />
        <LeadGen />
      </main>
      <Footer />
    </div>
  );
}

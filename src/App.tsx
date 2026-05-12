import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { Benefits } from './sections/Benefits';
import { Comparison } from './sections/Comparison';
import { Specifications } from './sections/Specifications';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { ProductFloatingShowcase } from './sections/ProductFloatingShowcase';
import { CTA } from './sections/CTA';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-dark-950 min-h-screen text-white font-sans antialiased selection:bg-primary-500/30">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-500 origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Header />
      
      <main>
        <Hero />
        <Benefits />
        <Comparison />
        <Specifications />
        <Testimonials />
        <FAQ />
        <ProductFloatingShowcase />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

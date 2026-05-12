import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/Button';
import GooeyNav from './GooeyNav';

const navItems = [
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Superioridade', href: '#comparacao' },
  { label: 'Avaliações', href: '#depoimentos' },
];

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'border-b border-white/5 bg-dark-950/80 py-4 backdrop-blur-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center text-xl font-bold tracking-tighter md:text-2xl">
            <img src="logo.png" alt="PLUNGE" className="relative z-10 h-auto w-20 scale-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.9)] drop-shadow-[0_0_25px_rgba(255,255,255,0.8)] drop-shadow-[0_0_45px_rgba(255,255,255,0.7)]" />
          </div>
        </div>

        <div className="hidden items-center md:flex">
          <GooeyNav
            items={navItems}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button
            size="sm"
            glow
            className="h-auto flex-col items-center justify-center gap-1 px-3 py-2 text-[10px] leading-none sm:px-4 sm:text-xs"
            onClick={() => {
              document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>COMPRAR AGORA</span>
            <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

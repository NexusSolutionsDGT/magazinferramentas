import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQ as FAQ_DATA } from '../constants';
import { Plus, Minus } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative border-t border-white/5 bg-dark-900 py-20 md:py-32">
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-primary-500/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl md:mb-16 md:text-5xl">
          DÚVIDAS <span className="text-glow text-primary-500">FREQUENTES</span>
        </h2>

        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl border transition-colors duration-300 ${
                  isOpen ? 'border-primary-500/30 bg-primary-500/[0.02]' : 'border-white/5 bg-dark-950 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-base font-semibold text-white sm:text-lg">{faq.question}</span>
                  <div className={`flex-shrink-0 rounded-full p-1 transition-colors ${isOpen ? 'bg-primary-500 text-dark-950' : 'bg-white/5 text-gray-400'}`}>
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 border-t border-white/5 px-6 pt-0 pb-6 leading-relaxed text-gray-400">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

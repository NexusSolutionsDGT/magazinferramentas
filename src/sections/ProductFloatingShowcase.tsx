import { useState } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Sparkles } from 'lucide-react';
import { FLOATING_PRODUCT_IMAGES } from '../constants';

const floatingPositions = [
  'md:left-[2%] md:top-14 md:w-[28%] md:-rotate-6',
  'md:left-1/2 md:top-6 md:w-[32%] md:-translate-x-1/2 md:rotate-2',
  'md:right-[2%] md:top-20 md:w-[26%] md:rotate-6',
];

export function ProductFloatingShowcase() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-dark-950 py-20 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary-500/10 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-mono uppercase tracking-[0.35em] text-primary-500">
            Showcase Visual
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl md:text-5xl">
            Show <span className="text-glow text-primary-500">Case</span>
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] px-6 py-8 shadow-[0_30px_120px_rgba(0,0,0,0.35)] backdrop-blur-sm md:min-h-[720px] md:px-10 md:py-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,230,0,0.12),transparent_40%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_65%)]" />
          <div className="pointer-events-none absolute inset-x-10 bottom-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="relative z-10 flex flex-col gap-6 md:absolute md:left-1/2 md:top-1/2 md:w-full md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2">

          
          </div>

          <div className="relative z-10 mt-10 flex flex-col items-center gap-8 md:mt-0 md:block">
            {FLOATING_PRODUCT_IMAGES.map((image, index) => {
              const imageMissing = failedImages[image.src];

              return (
                <motion.div
                  key={image.src}
                  className={`relative w-full max-w-[320px] ${floatingPositions[index] ?? ''} md:absolute md:max-w-none`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                >
                  <motion.div
                    animate={{ y: [0, -18, 0], rotate: [0, index === 1 ? 2 : -2, 0] }}
                    transition={{
                      duration: 5.5 + index,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="pointer-events-none absolute inset-x-[16%] bottom-2 h-8 rounded-full bg-black/50 blur-2xl" />
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/6 to-white/[0.02] p-4">
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-dark-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-300">
                        <ImageIcon className="h-3.5 w-3.5 text-primary-500" />
                        {image.label}
                      </div>

                      <div className="flex min-h-[260px] items-center justify-center rounded-[1.4rem] border border-dashed border-white/10 bg-dark-950/60 p-6">
                        {imageMissing ? (
                          <div className="flex flex-col items-center text-center text-sm text-gray-400">
                            <ImageIcon className="mb-3 h-10 w-10 text-primary-500" />
                            <p className="font-semibold text-white">Imagem não encontrada</p>
                          </div>
                        ) : (
                          <img
                            src={image.src}
                            alt={image.alt}
                            className="max-h-[280px] w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.45)] scale-160 transition-transform duration-500 hover:scale-105"
                            onError={() =>
                              setFailedImages((current) => ({
                                ...current,
                                [image.src]: true,
                              }))
                            }
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

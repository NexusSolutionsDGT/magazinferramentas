import { motion } from 'framer-motion';
import { SPECIFICATIONS, KIT_INCLUDES } from '../constants';
import { CheckCircle2, SlidersHorizontal, Wrench } from 'lucide-react';
import DotField from '../components/DotField';

export function Specifications() {
  return (
    <section className="relative overflow-hidden bg-dark-950 py-20 md:py-32">
      <div className="absolute inset-0 z-0">
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="#FFE600"
          gradientTo="#E0CB00"
          glowColor="#000000"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-sm font-mono uppercase tracking-widest text-primary-500">
            Dados Técnicos & Acessórios
          </h2>
          <h3 className="mb-6 text-3xl font-extrabold tracking-tighter md:text-5xl">
            O QUE VEM NA <span className="text-primary-500">MALETA</span>
          </h3>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Muito mais que uma parafusadeira. Um arsenal completo para qualquer tipo de desafio.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="mb-2 flex items-center gap-4 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-500/20 bg-primary-500/10">
                <SlidersHorizontal className="h-6 w-6 text-primary-500" />
              </div>
              <h4 className="text-2xl font-bold">Ficha Técnica</h4>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/5 bg-dark-900/80 shadow-2xl backdrop-blur-sm">
              {SPECIFICATIONS.map((spec, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-5 transition-colors hover:bg-white/5 ${
                    index !== SPECIFICATIONS.length - 1 ? 'border-b border-white/5' : ''
                  }`}
                >
                  <span className="font-medium text-gray-400">{spec.label}</span>
                  <span className="text-right font-bold text-white">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="mb-2 flex items-center gap-4 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-500/20 bg-primary-500/10">
                <Wrench className="h-6 w-6 text-primary-500" />
              </div>
              <h4 className="text-2xl font-bold">Itens do Kit Premium</h4>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {KIT_INCLUDES.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex items-start gap-3 rounded-xl border border-white/5 bg-dark-900/80 p-4 shadow-lg transition-all hover:border-primary-500/30 backdrop-blur-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500 transition-transform group-hover:scale-110" />
                  <span className="text-sm leading-tight font-medium text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { COMPARISON } from '../constants';
import { CheckCircle2, XCircle } from 'lucide-react';

export function Comparison() {
  return (
    <section id="comparacao" className="relative overflow-hidden border-y border-white/5 bg-dark-900 py-20 md:py-32">
      <div className="absolute top-1/2 left-0 h-64 w-64 rounded-full bg-primary-500/10 blur-[100px] point-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:mb-6 md:text-5xl">
            SUPERIORIDADE <span className="text-glow text-primary-500">TÉCNICA</span>
          </h2>
          <p className="mx-auto max-w-2xl text-gray-400">
            Não estamos aqui para competir. Estamos aqui para redefinir o padrão.
            Veja por que profissionais abandonam marcas tradicionais pela Atlas PRO.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-dark-950 shadow-2xl">
            <div className="grid grid-cols-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center justify-center p-3 text-center text-xs font-semibold text-gray-400 sm:p-6 sm:text-sm">Especificação</div>
              <div className="flex items-center justify-center border-x border-primary-500/20 bg-primary-500/5 p-3 text-center text-xs font-black text-primary-500 sm:p-6 sm:text-sm md:text-base">ATLAS 48V PRO</div>
              <div className="flex items-center justify-center p-3 text-center text-xs font-semibold text-gray-500 sm:p-6 sm:text-sm">Marcas Comuns</div>
            </div>

            {COMPARISON.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid grid-cols-3 border-b border-white/5 transition-colors hover:bg-white/[0.02] ${
                  index === COMPARISON.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <div className="flex items-center p-3 text-xs font-medium text-gray-300 sm:p-4 sm:text-sm md:p-6 md:text-base">
                  {item.feature}
                </div>
                <div className="flex items-center justify-center gap-1 border-x border-primary-500/20 bg-primary-500/[0.02] p-3 text-center text-xs font-bold text-white sm:gap-2 sm:p-4 sm:text-sm md:p-6 md:text-base">
                  <CheckCircle2 className="hidden h-3 w-3 flex-shrink-0 text-primary-500 sm:block sm:h-4 sm:w-4" />
                  {item.atlas}
                </div>
                <div className="flex items-center justify-center gap-1 p-3 text-center text-xs text-gray-500 sm:gap-2 sm:p-4 sm:text-sm md:p-6 md:text-base">
                  <XCircle className="hidden h-3 w-3 flex-shrink-0 text-red-500/50 sm:block sm:h-4 sm:w-4" />
                  {item.commum}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="absolute inset-y-0 left-1/3 -z-10 w-1/3 bg-primary-500/10 blur-xl pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

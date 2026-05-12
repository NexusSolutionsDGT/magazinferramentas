import { motion } from 'framer-motion';
import { Bolt, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PRODUCT } from '../constants';
import { FaBolt } from "react-icons/fa";

export function CTA() {
  return (
    <section id="cta" className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-dark-950 py-20 md:py-32">
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-500/20 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-[150px] pointer-events-none" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 font-mono text-sm uppercase tracking-widest text-red-500">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            Últimas unidades em estoque
          </div>

          <h2 className="mb-4 text-4xl font-black uppercase leading-tight tracking-tighter text-glow sm:text-5xl md:mb-6 md:text-7xl">
            FAÇA VOCÊ MESMO <br />
            <span className="text-white">OS SERVIÇOS DE CASA.</span>
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-xl text-gray-400">
            Conserte aquele móvel, monte seus armários e resolva o dia a dia
            sem depender de ninguém nem precisar pegar ferramenta emprestada.
          </p>

          <div className="mb-10 w-full rounded-3xl border border-white/10 bg-dark-900/50 p-6 shadow-2xl backdrop-blur-md sm:w-auto sm:p-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400 sm:text-sm">Kit profissional completo</p>
            <div className="mb-4 flex items-baseline justify-center gap-2">
              <span className="text-xl text-gray-500 line-through sm:text-3xl">R$ 297,00</span>
              <span className="text-4xl font-black text-primary-500 sm:text-5xl md:text-6xl">{PRODUCT.price}</span>
            </div>
            <p className="text-xs text-gray-400 sm:text-sm">à vista no PIX ({PRODUCT.pixDiscount}) ou Cartão</p>
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="xl" glow className="h-16 w-full text-lg sm:h-20 sm:w-auto sm:text-2xl">
              <Zap className="mr-2 h-6 w-6" />
              <a href="https://meli.la/1UspMzP" target="_blank" rel="noopener noreferrer">
                Quero o meu kit!
              </a>
            </Button>
          </div>

          <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-primary-500 sm:text-base">
            {PRODUCT.deliveryHighlight}
          </p>
        </motion.div>

        <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center text-sm text-gray-400 sm:flex-row">
          <ShieldCheck className="hidden h-4 w-4 text-emerald-500 sm:block" />
          <span>Compra e entrega com segurança pelo</span>
          <div className="flex w-fit items-center gap-1.5 rounded bg-[#FFE600] px-2 py-1 text-[#2D3277] shadow-[0_0_10px_rgba(255,230,0,0.1)]">
            <img src="/logomercadolivre.png" alt="Mercado Livre" className="h-auto w-30" />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm text-gray-400 sm:gap-6 xl:text-base">
          <div className="glow-effect z-10 flex items-center gap-3 rounded-full border border-[#FFE600]/30 bg-dark-900 px-5 py-3 shadow-[0_0_15px_rgba(255,230,0,0.15)] transition-all hover:shadow-[0_0_20px_rgba(255,230,0,0.3)]">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <span className="font-semibold text-white">Transação 100% segura via</span>
            <div className="flex w-fit items-center gap-1.5 rounded bg-[#FFE600] px-3 py-1 text-[#2D3277]">
              <img src="/logomercadolivre.png" alt="Mercado Livre" className="h-auto w-16" />
            </div>
          </div>

          <div className="flex w-full justify-center gap-4 sm:w-auto">
            <div className="box-glow flex items-center gap-2 rounded-full border border-white/10 bg-dark-900 px-4 py-2">
              <FaBolt color="#078a2e" className="h-5 w-5 text-primary-500 text-green-500" />
              <span style={{ color: "#078a2e" }}>
                FULL | entrega rápida
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import React from 'react';
import { BENEFITS } from '../constants';
import { Zap, Target, BatteryCharging, Gauge, Shield, Lightbulb } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  zap: <Zap className="w-6 h-6 text-primary-500" />,
  target: <Target className="w-6 h-6 text-primary-500" />,
  'battery-charging': <BatteryCharging className="w-6 h-6 text-primary-500" />,
  gauge: <Gauge className="w-6 h-6 text-primary-500" />,
  shield: <Shield className="w-6 h-6 text-primary-500" />,
  lightbulb: <Lightbulb className="w-6 h-6 text-primary-500" />,
};

export function Benefits() {
  return (
    <section id="beneficios" className="relative bg-dark-950 py-20 md:py-32" style={{ zIndex: 30 }}>
      <div className="absolute top-0 left-1/2 h-[1px] w-full max-w-3xl -translate-x-1/2 bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      <div className="absolute top-0 left-1/2 h-[300px] w-[800px] -translate-x-1/2 rounded-full bg-primary-500/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-sm font-mono uppercase tracking-widest text-primary-500"
          >
            Engenharia de Alto Nível
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            NADA ALÉM DE <br className="md:hidden" /> <span className="text-glow">PERFORMANCE ABSOLUTA.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl bg-white/5 p-[1px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-primary-500/20 to-primary-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex h-full flex-col items-start gap-6 rounded-xl border border-white/5 bg-dark-900 p-8 transition-colors duration-300 group-hover:border-primary-500/20">
                <div className="box-glow rounded-lg border border-white/5 bg-dark-950 p-3 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,230,0,0.3)]">
                  {iconMap[benefit.icon]}
                </div>
                <div>
                  <h4 className="mb-3 text-xl font-bold">{benefit.title}</h4>
                  <p className="text-sm leading-relaxed text-gray-400">{benefit.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

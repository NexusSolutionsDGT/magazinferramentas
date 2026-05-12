import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';
import DotField from '../components/DotField';

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative overflow-hidden bg-dark-950 py-20 md:py-32">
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
        <div className="mb-12 flex flex-col items-center justify-between gap-6 text-center md:mb-16 md:flex-row md:items-end md:text-left">
          <div className="max-w-2xl">
            <h2 className="mb-4 text-sm font-mono uppercase tracking-widest text-primary-500">
              Prova Social
            </h2>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              A ESCOLHA DOS <br />
              <span className="text-glow text-primary-500">PONTAS DE LANÇA.</span>
            </h3>
          </div>
          <div className="text-right">
            <div className="mb-2 flex items-center justify-end gap-2 text-primary-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <p className="font-medium text-gray-400">4.9/5 Média • +12.000 entregas</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col rounded-2xl border border-white/5 bg-dark-900 overflow-hidden transition-colors hover:border-primary-500/30"
            >
              {/* Foto do produto/resultado — proporção 3:4 */}
              <div className="overflow-hidden" style={{ aspectRatio: '3 / 4' }}>
                <img
                  src={testimonial.image}
                  alt={`Resultado de ${testimonial.name}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Rodapé do card */}
              <div className="p-4">
                {/* Estrelas + nome */}
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{testimonial.name}</h4>
                    <p className="text-xs font-mono uppercase tracking-wider text-primary-500">
                      {testimonial.role}
                    </p>
                  </div>
                  <div className="flex gap-0.5 text-primary-500">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Texto do depoimento */}
                <p className="text-sm italic text-gray-400 leading-snug">
                  "{testimonial.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
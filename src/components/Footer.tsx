import { Handshake } from 'lucide-react';
import DotField from './DotField';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-dark-950 pt-16 pb-8">
      <div className="absolute inset-0 z-0 opacity-50">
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
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/5 pb-10 md:flex-row">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-center text-2xl font-bold tracking-tighter text-white md:justify-start">
              <img
                src="/logo.png"
                alt="PLUNGE"
                className="relative z-10 h-auto w-30 drop-shadow-[0_0_10px_rgba(255,255,255,0.9)] drop-shadow-[0_0_25px_rgba(255,255,255,0.8)] drop-shadow-[0_0_45px_rgba(255,255,255,0.7)]"
              />
            </div>
            <div className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-400 md:justify-start">
              <span className="font-medium">Parceiro Oficial:</span>
              <div className="flex w-fit items-center gap-1.5 rounded bg-[#FFE600] px-2 py-0.5 text-[#2D3277]">
                <img src="/logomercadolivre.png" alt="Mercado Livre" className="h-auto w-16" />
              </div>
            </div>
          </div>
          <p className="max-w-sm text-center text-sm text-gray-500 md:text-right">
            Ferramentas de alta performance projetadas para desafiar os limites do que é possível construir.
          </p>
        </div>

        <div className="flex justify-center pt-8 text-xs text-gray-600">
          <p className="text-center">© {new Date().getFullYear()} Magazin Brasil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

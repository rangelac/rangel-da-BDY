import { Building2, CarFront, MapPinned, RefreshCw } from 'lucide-react';

const PILLARS = [
  {
    icon: CarFront,
    title: 'Linha Completa (14 Modelos)',
    desc: 'Do Dolphin Mini à Picape Shark 4x4, todos os elétricos e super híbridos DM-i/Flex.',
  },
  {
    icon: MapPinned,
    title: 'Todos os 22 Municípios do Acre',
    desc: 'Atendimento presencial em Rio Branco e 100% digital para todo o interior acreano.',
  },
  {
    icon: RefreshCw,
    title: 'Seu Usado Vale Mais na Troca',
    desc: 'Pré-avaliação rápida por vídeo ou foto no WhatsApp com condição especial Raviera.',
  },
  {
    icon: Building2,
    title: 'CNPJ, Produtor Rural, PCD & App',
    desc: 'Faturamento direto de fábrica e simulações personalizadas para cada perfil.',
  },
];

export function TrustBar() {
  return (
    <section className="relative z-10 border-y border-white/10 bg-[#0B1220] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/35 hover:bg-white/[0.05]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/25">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { CarFront, MessageCircle, X } from 'lucide-react';
import { SELLER } from '../config/seller';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

const QUICK_TOPICS = [
  {
    label: 'Cotação Dolphin Mini / Dolphin',
    msg: 'Olá Rangel! Quero cotação atualizada do BYD Dolphin Mini / Dolphin na Raviera Rio Branco.',
    tag: 'concierge_dolphin',
  },
  {
    label: 'Cotação Song Pro / Song Plus',
    msg: 'Olá Rangel! Quero cotação dos SUVs híbridos BYD Song Pro / Song Plus.',
    tag: 'concierge_song',
  },
  {
    label: 'BYD Shark 4x4 (Agro / CNPJ)',
    msg: 'Olá Rangel! Quero saber condições da picape BYD Shark 4x4 (incluindo CNPJ / Produtor Rural).',
    tag: 'concierge_shark',
  },
  {
    label: 'Avaliar meu usado na troca',
    msg: 'Olá Rangel! Quero avaliar meu carro atual para dar na troca em um BYD 0km.',
    tag: 'concierge_tradein',
  },
];

export function FloatingConcierge() {
  const [open, setOpen] = useState(false);

  const directHref = buildWhatsAppUrl(
    'Olá Rangel! Vim pelo seu site e quero falar com você sobre os modelos BYD no Acre.'
  );

  return (
    <>
      {/* Desktop Floating Widget */}
      <div className="fixed bottom-5 right-5 z-40 hidden md:flex flex-col items-end gap-3">
        {open && (
          <div className="w-80 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#070B12] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <img
                  src={SELLER.heroPortrait}
                  alt={SELLER.brandName}
                  className="h-10 w-10 rounded-full object-cover object-top border border-cyan-400/50 bg-slate-800"
                />
                <div>
                  <p className="font-display text-sm font-extrabold">{SELLER.brandName}</p>
                  <p className="text-[11px] text-emerald-300 font-medium">
                    ● Online no WhatsApp • Acre
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar atalho"
                className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 space-y-2">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Escolha o assunto para abrir direto no meu WhatsApp:
              </p>
              {QUICK_TOPICS.map((topic) => (
                <a
                  key={topic.tag}
                  href={buildWhatsAppUrl(topic.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      ctaLocation: topic.tag,
                      intent: topic.label,
                    })
                  }
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-900"
                >
                  <span>{topic.label}</span>
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                </a>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="group flex items-center gap-3 rounded-full bg-[#25D366] p-1.5 pr-5 text-slate-950 shadow-2xl shadow-emerald-600/30 transition hover:scale-[1.03] hover:bg-[#2be06f] cursor-pointer"
          aria-label="Abrir atendimento WhatsApp com Rangel da BYD"
        >
          <img
            src={SELLER.heroPortrait}
            alt="Rangel da BYD"
            className="h-11 w-11 rounded-full object-cover object-top bg-[#070B12] ring-2 ring-white"
          />
          <div className="text-left leading-tight">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-900/80">
              WhatsApp Direto
            </span>
            <span className="font-display text-sm font-extrabold">Falar com o Rangel</span>
          </div>
        </button>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#070B12]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="#modelos"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-3 text-xs font-bold text-white"
          >
            <CarFront className="h-4 w-4 text-cyan-300" />
            Ver 14 Modelos
          </a>

          <a
            href={directHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              handleWhatsAppLeadClick({
                ctaLocation: 'mobile_sticky_whatsapp',
                intent: 'mobile_direct',
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-3 text-xs font-extrabold text-slate-950 shadow-lg"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Rangel
          </a>
        </div>
      </div>
    </>
  );
}

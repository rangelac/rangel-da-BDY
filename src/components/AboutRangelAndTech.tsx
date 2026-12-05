import { Award, BatteryCharging, Instagram, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { SELLER } from '../config/seller';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

export function AboutRangelAndTech() {
  const directChatHref = buildWhatsAppUrl(
    'Olá Rangel! Vi sua história no site e quero conversar com você sobre um BYD na Raviera Rio Branco.'
  );

  return (
    <section id="sobre" className="bg-white py-16 sm:py-20 text-slate-900 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          {/* Portrait & Instagram Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0C1728] to-[#070B12] p-6 pb-0 text-white shadow-2xl">
              <div className="pointer-events-none absolute -top-12 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#00C6FF]/25 blur-3xl animate-portrait-halo" />

              <div className="relative flex items-center justify-between text-xs text-cyan-300 font-bold mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4" />
                  Raviera BYD • Rio Branco
                </span>
                <a
                  href={SELLER.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-pink-300 hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  {SELLER.instagramHandle}
                </a>
              </div>

              <div className="relative mx-auto max-w-xs pt-2">
                <img
                  src={SELLER.heroPortrait}
                  alt="Rangel da BYD - Consultor Especialista BYD no Acre"
                  loading="lazy"
                  className="w-full h-auto object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] animate-portrait-float"
                />
              </div>

              <div className="relative -mx-6 bg-slate-950/90 px-6 py-4 backdrop-blur-md border-t border-white/10 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-extrabold text-white">
                    {SELLER.brandName}
                  </p>
                  <p className="text-xs text-slate-300">Atendimento VIP • {SELLER.whatsappDisplay}</p>
                </div>
                <a
                  href={directChatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      ctaLocation: 'about_rangel_card',
                      intent: 'direct_contact',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-[#2be06f]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Bio + BYD Technology Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200">
                QUEM ATENDE VOCÊ NA RAVIERA BYD
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Por que comprar seu BYD com o {SELLER.brandName}?
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Comprar um carro elétrico ou Super Híbrido é uma mudança de vida — e exige um
                consultor que conheça de verdade a realidade do Acre. Na{' '}
                <strong className="text-slate-900">Raviera BYD Rio Branco</strong>, eu acompanho
                você desde a conta da economia no combustível até a explicação completa sobre
                carregador residencial, garantia de fábrica, avaliação justa do seu seminovo e
                entrega do carro.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <ShieldCheck className="h-6 w-6 text-cyan-600 mb-2" />
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  Bateria Blade Ultra Segura
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Tecnologia LFP patenteada pela BYD com resistência extrema a calor e impacto, e 8
                  anos de garantia de bateria.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <Zap className="h-6 w-6 text-cyan-600 mb-2" />
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  Super Híbridos DM-i (1.200 km)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Rode no modo elétrico na cidade e viaje pela BR-364 ou BR-317 com tranquilidade e
                  economia impressionante.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <BatteryCharging className="h-6 w-6 text-cyan-600 mb-2" />
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  Suporte Pós-Venda & Recarga
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Orientação completa sobre Wallbox residencial, carregador portátil e revisões na
                  concessionária em Rio Branco.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={directChatHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  handleWhatsAppLeadClick({
                    ctaLocation: 'about_rangel_cta',
                    intent: 'direct_contact',
                  })
                }
                className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-[#2be06f]"
              >
                <MessageCircle className="h-5 w-5" />
                Conversar com o Rangel no WhatsApp
              </a>

              <a
                href={SELLER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-pink-400 hover:text-pink-700"
              >
                <Instagram className="h-4 w-4 text-pink-600" />
                Seguir {SELLER.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

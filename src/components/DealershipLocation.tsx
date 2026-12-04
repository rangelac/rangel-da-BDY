import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SELLER } from '../config/seller';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

export function DealershipLocation() {
  const visitWhatsappHref = buildWhatsAppUrl(
    'Olá Rangel! Vou passar na Raviera BYD Rio Branco (BR-364) e quero confirmar horário para ser atendido por você.'
  );

  return (
    <section id="localizacao" className="bg-[#0B1220] py-16 sm:py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Dealership Info + Facade Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#070B12] p-6 space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-300 border border-cyan-400/25">
                <MapPin className="h-3.5 w-3.5" />
                ONDE NOS ENCONTRAR EM RIO BRANCO
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
                {SELLER.dealership}
              </h2>

              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/raviera-showroom.jpeg"
                  alt="Concessionária Raviera BYD Rio Branco - Acre"
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-400 mt-1" />
                  <span>{SELLER.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-cyan-400 mt-1" />
                  <div>
                    <p>{SELLER.hoursWeek}</p>
                    <p className="text-slate-400">{SELLER.hoursSat}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>
                    WhatsApp Rangel: <strong className="text-white">{SELLER.whatsappDisplay}</strong>{' '}
                    • Loja: {SELLER.storePhone}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={visitWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  handleWhatsAppLeadClick({
                    ctaLocation: 'dealership_visit_whatsapp',
                    intent: 'store_visit',
                  })
                }
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:bg-[#2be06f]"
              >
                <MessageCircle className="h-4 w-4" />
                Avisar o Rangel da visita
              </a>

              <a
                href={SELLER.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4 text-cyan-300" />
                Traçar rota
              </a>
            </div>
          </div>

          {/* Embedded Google Maps */}
          <div className="lg:col-span-7 min-h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-[#070B12] shadow-2xl">
            <iframe
              title="Mapa Raviera BYD Rio Branco - BR-364, 4260"
              src={SELLER.mapsEmbedUrl}
              className="h-full w-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

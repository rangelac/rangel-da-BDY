import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { SELLER } from '../config/seller';
import { MONTHLY_OFFER } from '../config/offers';
import { BYD_CARS } from '../data/cars';
import { ACRE_MUNICIPALITIES } from '../data/acreMunicipalities';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

export function Footer() {
  const footerWhatsapp = buildWhatsAppUrl(
    'Olá Rangel! Vim pelo rodapé do seu site e gostaria de falar com você sobre um BYD no Acre.'
  );

  return (
    <footer className="bg-[#05080E] text-slate-400 border-t border-white/10 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-display text-xl font-extrabold text-white">
              {SELLER.brandName}{' '}
              <span className="text-cyan-400 font-semibold text-sm">• {SELLER.dealership}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400 max-w-xl">
              Portfólio oficial de atendimento comercial de <strong>Rangel da BYD</strong>,
              consultor especialista na concessionária Raviera BYD Rio Branco – Acre. Atendimento
              VIP presencial e digital para os 22 municípios do estado.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SELLER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:border-pink-400/50"
            >
              <Instagram className="h-4 w-4 text-pink-400" />
              {SELLER.instagramHandle}
            </a>

            <a
              href={footerWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleWhatsAppLeadClick({
                  ctaLocation: 'footer_whatsapp',
                  intent: 'footer_contact',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-[#2be06f]"
            >
              <MessageCircle className="h-4 w-4" />
              {SELLER.whatsappDisplay}
            </a>
          </div>
        </div>

        {/* Internal SEO Directory Links: 14 Models + 22 Acre Municipalities */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pb-8 border-b border-white/10 text-xs">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3">
              Modelos BYD no Acre ({BYD_CARS.length})
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {BYD_CARS.map((car) => (
                <li key={car.id}>
                  <a
                    href={`/modelos/${car.slug}/`}
                    className="text-slate-400 hover:text-cyan-300 transition"
                  >
                    {car.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3 inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Atendimento BYD nos {ACRE_MUNICIPALITIES.length} Municípios do Acre
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 gap-y-1.5">
              {ACRE_MUNICIPALITIES.map((city) => (
                <li key={city.id}>
                  <a
                    href={`/cidades/${city.id}/`}
                    className="text-slate-400 hover:text-cyan-300 transition"
                  >
                    BYD {city.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] leading-relaxed text-slate-500">
          <p>
            © {new Date().getFullYear()} {SELLER.brandName} • {SELLER.address}.{' '}
            {MONTHLY_OFFER.validUntilText} Preços exibidos como referência inicial de mercado e
            sujeitos a alteração sem aviso prévio.
          </p>
          <p className="shrink-0">
            Site oficial:{' '}
            <a href={SELLER.siteUrl} className="text-cyan-400 hover:underline">
              rangelbyd.cartao.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { MessageCircle, Sparkles } from 'lucide-react';
import { MONTHLY_OFFER } from '../config/offers';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

export function OfferTicker() {
  if (!MONTHLY_OFFER.enabled) return null;

  const href = buildWhatsAppUrl(MONTHLY_OFFER.whatsappMessage);

  return (
    <div className="relative z-50 border-b border-cyan-400/20 bg-gradient-to-r from-[#070B12] via-[#0B192E] to-[#070B12] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-cyan-300 border border-cyan-400/30">
            <Sparkles className="h-3 w-3" />
            {MONTHLY_OFFER.badge}
          </span>
          <p className="truncate font-medium text-slate-200">{MONTHLY_OFFER.headline}</p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            handleWhatsAppLeadClick({
              ctaLocation: 'offer_ticker',
              intent: 'monthly_offer',
            })
          }
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1 text-xs font-bold text-slate-950 transition hover:bg-[#2be06f] shadow-sm"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {MONTHLY_OFFER.ctaLabel}
        </a>
      </div>
    </div>
  );
}

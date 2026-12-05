import { useEffect, useState } from 'react';
import { Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { SELLER } from '../config/seller';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

const NAV_LINKS = [
  { label: 'Modelos (14)', href: '#modelos' },
  { label: 'Comparar', href: '#comparar' },
  { label: 'Parcelas & Economia', href: '#economia' },
  { label: 'Mapa do Acre', href: '#mapa-acre' },
  { label: 'Troca & Test-Drive', href: '#atendimento' },
  { label: 'Sobre o Rangel', href: '#sobre' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerWhatsappHref = buildWhatsAppUrl(
    'Olá Rangel! Vim pelo seu site oficial e gostaria de atendimento sobre os modelos BYD na Raviera Rio Branco.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070B12]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-[#070B12]/85 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#topo" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C6FF] to-[#0066FF] text-white font-display font-extrabold text-lg shadow-md shadow-cyan-500/25">
            R
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition">
                {SELLER.brandName}
              </span>
              <span className="hidden sm:inline-block rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 border border-cyan-400/20">
                Raviera BYD
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Seu Especialista BYD no Acre</p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={SELLER.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @rangeldabyd"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
          >
            <Instagram className="h-4 w-4 text-pink-400" />
            <span>{SELLER.instagramHandle}</span>
          </a>

          <a
            href={headerWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              handleWhatsAppLeadClick({
                ctaLocation: 'header_cta',
                intent: 'general_consultation',
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-[#2ae16e] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Falar com o Rangel</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/10"
            aria-label="Abrir menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A101C] px-4 py-4">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href={SELLER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-pink-300 hover:bg-white/5"
            >
              <Instagram className="h-4 w-4" />
              Instagram {SELLER.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

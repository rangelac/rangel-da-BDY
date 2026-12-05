import { useState } from 'react';
import { Check, Eye, Fuel, GitCompare, MessageCircle, Zap } from 'lucide-react';
import type { BydCarModel } from '../data/cars';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface CarCardProps {
  car: BydCarModel;
  isCompared: boolean;
  onToggleCompare: (carId: string) => void;
  onOpenDetails: (car: BydCarModel, initialColorIdx?: number) => void;
}

export function CarCard({
  car,
  isCompared,
  onToggleCompare,
  onOpenDetails,
}: CarCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const activeColor = car.colors[selectedColorIdx] || car.colors[0];

  const whatsappHref = buildWhatsAppUrl(
    `Olá Rangel! Tenho interesse no ${car.name} na cor *${activeColor.name}* (${car.powertrainLabel}, a partir de ${car.priceFormatted}). Pode me enviar a condição especial e disponibilidade na Raviera BYD Rio Branco?`
  );

  const isEV = car.powertrain === 'EV';

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-slate-900/10">
      {/* Top visual & badges */}
      <div>
        <div className="relative bg-gradient-to-b from-slate-100 via-slate-50 to-white px-5 pt-5 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                isEV
                  ? 'bg-cyan-50 text-cyan-800 border border-cyan-200'
                  : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
              }`}
            >
              {isEV ? <Zap className="h-3 w-3" /> : <Fuel className="h-3 w-3" />}
              {car.powertrainLabel}
            </span>

            {car.badge && (
              <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                {car.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(car, selectedColorIdx)}
            className="mt-3 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#D2D5D9] cursor-pointer"
            aria-label={`Ver detalhes de ${car.name}`}
          >
            <img
              key={activeColor.image}
              src={activeColor.image}
              alt={`${car.name} - ${activeColor.name}`}
              loading="lazy"
              className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                activeColor.image.includes('/colors/')
                  ? 'object-cover object-center'
                  : 'object-contain p-3'
              }`}
            />
          </button>

          {/* Interactive color dots */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              {car.colors.map((color, idx) => {
                const isSelected = idx === selectedColorIdx;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    title={`Visualizar cor: ${color.name}`}
                    aria-label={`Selecionar cor ${color.name}`}
                    className={`h-4 w-4 shrink-0 rounded-full border transition-transform cursor-pointer ${
                      isSelected
                        ? 'scale-115 border-cyan-600 ring-2 ring-cyan-500/35'
                        : 'border-slate-300 hover:scale-110'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
              <span className="ml-1 text-[11px] font-semibold text-slate-600 truncate">
                {activeColor.name}
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-500 shrink-0">
              {car.bodyStyle} • {car.seats} lug.
            </span>
          </div>
        </div>

        {/* Body Info */}
        <div className="px-5 pt-3 pb-4">
          <h3 className="font-display text-xl font-extrabold text-slate-900">{car.name}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">{car.tagline}</p>

          <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-2.5 border border-slate-100 text-center">
            <div>
              <p className="text-[10px] font-medium uppercase text-slate-500">Potência</p>
              <p className="text-xs font-bold text-slate-900 truncate">{car.specs.power}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase text-slate-500">Autonomia</p>
              <p className="text-xs font-bold text-cyan-700 truncate">
                {car.specs.combinedRange || car.specs.electricRange}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase text-slate-500">0–100 km/h</p>
              <p className="text-xs font-bold text-slate-900 truncate">{car.specs.zeroToHundred}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Price & CTAs */}
      <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="block text-[11px] font-medium text-slate-500">Preço de referência</span>
            <p className="font-display text-xl font-extrabold text-slate-900">
              <span className="text-xs font-semibold text-slate-600 mr-1">A partir de</span>
              {car.priceFormatted}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompare(car.id)}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              isCompared
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-400 hover:text-cyan-700'
            }`}
          >
            {isCompared ? <Check className="h-3.5 w-3.5" /> : <GitCompare className="h-3.5 w-3.5" />}
            <span>{isCompared ? 'No comparador' : 'Comparar'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              handleWhatsAppLeadClick({
                carName: car.name,
                carColor: activeColor.name,
                estimatedValue: car.startingPrice,
                ctaLocation: 'catalog_card_whatsapp',
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-[#2be06f]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Cotar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenDetails(car, selectedColorIdx)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white cursor-pointer"
          >
            <Eye className="h-4 w-4 shrink-0" />
            <span>Detalhes & Cores</span>
          </button>
        </div>
      </div>
    </article>
  );
}

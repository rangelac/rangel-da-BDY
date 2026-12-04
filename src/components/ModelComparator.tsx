import { GitCompare, MessageCircle, Plus, X } from 'lucide-react';
import { BYD_CARS } from '../data/cars';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface ModelComparatorProps {
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
}

const PRESETS = [
  { label: 'Dolphin Mini vs Dolphin', ids: ['dolphin-mini', 'dolphin'] },
  { label: 'Song Pro vs Song Plus', ids: ['song-pro', 'song-plus'] },
  { label: 'King DM-i vs Seal', ids: ['king', 'seal'] },
  { label: 'Shark 4x4 vs Atto 8', ids: ['shark', 'atto-8'] },
];

export function ModelComparator({ compareIds, onSetCompareIds }: ModelComparatorProps) {
  const activeIds = compareIds.length >= 2 ? compareIds : ['dolphin-mini', 'song-pro'];
  const selectedCars = activeIds
    .map((id) => BYD_CARS.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const updateSlot = (slotIdx: number, newId: string) => {
    const next = [...activeIds];
    next[slotIdx] = newId;
    onSetCompareIds(Array.from(new Set(next)).slice(0, 3));
  };

  const addThirdSlot = () => {
    if (activeIds.length >= 3) return;
    const unused = BYD_CARS.find((c) => !activeIds.includes(c.id));
    if (unused) onSetCompareIds([...activeIds, unused.id]);
  };

  const removeSlot = (slotIdx: number) => {
    if (activeIds.length <= 2) return;
    onSetCompareIds(activeIds.filter((_, idx) => idx !== slotIdx));
  };

  const compareNames = selectedCars.map((c) => c.name).join(' vs ');
  const compareWhatsappHref = buildWhatsAppUrl(
    `Olá Rangel! Estou comparando no seu site: *${compareNames}*. Qual você me recomenda e quais as condições de cada um na Raviera BYD Rio Branco?`
  );

  return (
    <section id="comparar" className="bg-white py-14 sm:py-20 text-slate-900 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              <GitCompare className="h-3.5 w-3.5 text-cyan-600" />
              COMPARADOR INTELIGENTE BYD
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Compare os modelos lado a lado
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Em dúvida entre dois carros? Compare potência, autonomia, bateria e preço e envie sua
              dúvida direto para o Rangel.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => onSetCompareIds(preset.ids)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-cyan-500 hover:bg-cyan-50 hover:text-cyan-800 transition cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selector Row */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {selectedCars.map((car, idx) => (
            <div
              key={`${car.id}-${idx}`}
              className="relative rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Modelo {idx + 1}
                </label>
                {selectedCars.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeSlot(idx)}
                    aria-label="Remover modelo da comparação"
                    className="rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-800 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                value={car.id}
                onChange={(e) => updateSlot(idx, e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-cyan-500 focus:outline-none"
              >
                {BYD_CARS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} ({opt.priceFormatted})
                  </option>
                ))}
              </select>

              <div className="mt-3 flex h-32 items-center justify-center rounded-xl bg-white p-2 border border-slate-100">
                <img src={car.image} alt={car.name} className="max-h-full w-auto object-contain" />
              </div>
            </div>
          ))}

          {selectedCars.length < 3 && (
            <button
              type="button"
              onClick={addThirdSlot}
              className="flex min-h-[210px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 p-6 text-slate-600 transition hover:border-cyan-500 hover:bg-cyan-50/40 hover:text-cyan-800 cursor-pointer"
            >
              <Plus className="h-7 w-7" />
              <span className="font-display text-sm font-bold">Adicionar 3º modelo</span>
              <span className="text-xs text-slate-500">Compare até 3 BYD juntos</span>
            </button>
          )}
        </div>

        {/* Comparison Table */}
        <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Especificação
                </th>
                {selectedCars.map((car) => (
                  <th key={car.id} className="px-5 py-3.5 font-display text-base font-extrabold text-slate-900">
                    {car.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { label: 'Motorização', get: (c: (typeof selectedCars)[0]) => c.powertrainLabel },
                {
                  label: 'Preço de referência',
                  get: (c: (typeof selectedCars)[0]) => `A partir de ${c.priceFormatted}`,
                },
                { label: 'Potência', get: (c: (typeof selectedCars)[0]) => c.specs.power },
                { label: 'Torque', get: (c: (typeof selectedCars)[0]) => c.specs.torque },
                { label: '0 a 100 km/h', get: (c: (typeof selectedCars)[0]) => c.specs.zeroToHundred },
                { label: 'Bateria Blade', get: (c: (typeof selectedCars)[0]) => c.specs.battery },
                {
                  label: 'Autonomia Elétrica',
                  get: (c: (typeof selectedCars)[0]) => c.specs.electricRange,
                },
                {
                  label: 'Autonomia Combinada',
                  get: (c: (typeof selectedCars)[0]) => c.specs.combinedRange || '100% Elétrico',
                },
                { label: 'Tração / Lugares', get: (c: (typeof selectedCars)[0]) => `${c.specs.drive} • ${c.seats} lug.` },
              ].map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-semibold text-slate-600">{row.label}</td>
                  {selectedCars.map((car) => (
                    <td key={`${car.id}-${row.label}`} className="px-5 py-3 font-bold text-slate-900">
                      {row.get(car)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-[#070B12] p-5 text-white">
          <div>
            <p className="font-display text-base font-bold">
              Quer saber qual dos {selectedCars.length} combina mais com sua rotina no Acre?
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              Envie essa comparação pronta no WhatsApp do Rangel e receba a conta na ponta do lápis.
            </p>
          </div>
          <a
            href={compareWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              handleWhatsAppLeadClick({
                carName: compareNames,
                ctaLocation: 'comparator_whatsapp',
                intent: 'comparison',
              })
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:bg-[#2be06f]"
          >
            <MessageCircle className="h-4 w-4" />
            Comparar com o Rangel no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { MessageCircle, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { BYD_CARS, type BodyStyleType, type BydCarModel, type PowertrainType } from '../data/cars';
import { CarCard } from './CarCard';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface CatalogSectionProps {
  compareIds: string[];
  onToggleCompare: (carId: string) => void;
  onOpenDetails: (car: BydCarModel, initialColorIdx?: number) => void;
}

type PowertrainFilter = 'ALL' | PowertrainType;
type BodyFilter = 'ALL' | BodyStyleType | '7LUG';

export function CatalogSection({
  compareIds,
  onToggleCompare,
  onOpenDetails,
}: CatalogSectionProps) {
  const [powertrainFilter, setPowertrainFilter] = useState<PowertrainFilter>('ALL');
  const [bodyFilter, setBodyFilter] = useState<BodyFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BYD_CARS.filter((car) => {
      if (powertrainFilter !== 'ALL' && car.powertrain !== powertrainFilter) return false;
      if (bodyFilter === '7LUG' && car.seats < 7) return false;
      if (bodyFilter !== 'ALL' && bodyFilter !== '7LUG' && car.bodyStyle !== bodyFilter) {
        return false;
      }
      if (q) {
        const haystack = `${car.name} ${car.tagline} ${car.bodyStyle} ${car.powertrainLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [powertrainFilter, bodyFilter, searchQuery]);

  const helpChoosingHref = buildWhatsAppUrl(
    'Olá Rangel! Estou vendo os 14 modelos BYD no seu site e gostaria da sua recomendação para o meu uso aqui no Acre.'
  );

  return (
    <section id="modelos" className="bg-[#F8FAFC] py-14 sm:py-20 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
              CATÁLOGO COMPLETO RAVIERA BYD • 14 MODELOS
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Escolha o seu próximo BYD 0km no Acre
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Clique em qualquer modelo para escolher versão, cor ou falar diretamente com o Rangel
              no WhatsApp com o carro já identificado.
            </p>
          </div>

          <a
            href={helpChoosingHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              handleWhatsAppLeadClick({
                ctaLocation: 'catalog_help_choosing',
                intent: 'recommendation',
              })
            }
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md transition hover:bg-slate-800"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Em dúvida? Peça ajuda ao Rangel</span>
          </a>
        </div>

        {/* Filters & Search Bar */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Powertrain Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'ALL', label: `Todos os Modelos (${BYD_CARS.length})` },
                {
                  id: 'EV',
                  label: `100% Elétricos (${BYD_CARS.filter((c) => c.powertrain === 'EV').length})`,
                },
                {
                  id: 'DM-i',
                  label: `Super Híbridos DM-i / Flex (${
                    BYD_CARS.filter((c) => c.powertrain === 'DM-i').length
                  })`,
                },
              ].map((tab) => {
                const active = powertrainFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPowertrainFilter(tab.id as PowertrainFilter)}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar modelo (ex: Dolphin, Song, Shark...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Body Style Pills */}
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Categoria:
            </span>
            {[
              { id: 'ALL', label: 'Todas' },
              { id: 'Hatch', label: 'Hatches' },
              { id: 'SUV', label: 'SUVs' },
              { id: 'Sedã', label: 'Sedãs' },
              { id: 'Picape', label: 'Picape 4x4' },
              { id: '7LUG', label: '7 Lugares' },
            ].map((pill) => {
              const active = bodyFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setBodyFilter(pill.id as BodyFilter)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {filteredCars.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                isCompared={compareIds.includes(car.id)}
                onToggleCompare={onToggleCompare}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              Nenhum modelo encontrado com esse filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setPowertrainFilter('ALL');
                setBodyFilter('ALL');
                setSearchQuery('');
              }}
              className="mt-3 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Limpar filtros e mostrar todos os 14 modelos
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-500">
          * Preços de referência sujeitos a alterações conforme lote, cor e condições comerciais da
          Raviera BYD Rio Branco. Consulte sempre a proposta atualizada com o Rangel.
        </p>
      </div>
    </section>
  );
}

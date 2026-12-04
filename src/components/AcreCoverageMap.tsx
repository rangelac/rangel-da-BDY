import { useMemo, useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Navigation, Search, Truck } from 'lucide-react';
import {
  ACRE_BORDER_COORDS,
  ACRE_MUNICIPALITIES,
  ACRE_REGIONS,
  BR_317_COORDS,
  BR_364_COORDS,
  projectAcreCoords,
  type AcreMunicipality,
  type AcreRegionId,
} from '../data/acreMunicipalities';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

function coordsToSvgPoints(coords: [number, number][]): string {
  return coords
    .map(([lat, lon]) => {
      const { x, y } = projectAcreCoords(lat, lon);
      return `${x},${y}`;
    })
    .join(' ');
}

export function AcreCoverageMap() {
  const [selectedCityId, setSelectedCityId] = useState<string>('rio-branco');
  const [activeRegion, setActiveRegion] = useState<AcreRegionId | 'ALL'>('ALL');
  const [citySearch, setCitySearch] = useState('');

  const borderPoints = useMemo(() => coordsToSvgPoints(ACRE_BORDER_COORDS), []);
  const br364Points = useMemo(() => coordsToSvgPoints(BR_364_COORDS), []);
  const br317Points = useMemo(() => coordsToSvgPoints(BR_317_COORDS), []);

  const selectedCity: AcreMunicipality = useMemo(
    () =>
      ACRE_MUNICIPALITIES.find((c) => c.id === selectedCityId) || ACRE_MUNICIPALITIES[0],
    [selectedCityId]
  );

  const visibleCities = useMemo(() => {
    const q = citySearch.trim().toLowerCase();
    return ACRE_MUNICIPALITIES.filter((c) => {
      if (activeRegion !== 'ALL' && c.regionId !== activeRegion) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.regionName.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activeRegion, citySearch]);

  const cityWhatsappHref = buildWhatsAppUrl(
    `Olá Rangel! Sou de *${selectedCity.name} – AC* (${selectedCity.regionName}) e gostaria de atendimento sobre os modelos BYD na Raviera Rio Branco.`
  );

  const regionStyle = ACRE_REGIONS[selectedCity.regionId];

  return (
    <section
      id="mapa-acre"
      className="relative overflow-hidden bg-gradient-to-b from-[#091220] to-[#070B12] py-16 sm:py-20 text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
              <MapPin className="h-3.5 w-3.5" />
              COBERTURA TOTAL • TODOS OS 22 MUNICÍPIOS DO ACRE
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Do Baixo Acre ao Vale do Juruá: atendimento VIP no seu município
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Clique em qualquer cidade no <strong className="text-white">Mapa do Acre</strong>{' '}
              ou na lista ao lado. Fazemos aprovação de financiamento, avaliação de usado por vídeo e
              planejamento de entrega para todo o estado.
            </p>
          </div>
        </div>

        {/* Region Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveRegion('ALL')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeRegion === 'ALL'
                ? 'bg-white text-slate-950'
                : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            Todas as 5 Regionais (22 cidades)
          </button>
          {(Object.keys(ACRE_REGIONS) as AcreRegionId[]).map((regId) => {
            const reg = ACRE_REGIONS[regId];
            const active = activeRegion === regId;
            return (
              <button
                key={regId}
                type="button"
                onClick={() => setActiveRegion(regId)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer border ${
                  active
                    ? 'bg-white text-slate-950 border-white'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: reg.color }}
                />
                {reg.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Interactive SVG Acre Map */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0B1628] p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-400">
              <span className="font-semibold text-cyan-300">
                Mapa Interativo do Estado do Acre (22 municípios)
              </span>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-0.5 w-4 bg-amber-400 inline-block" /> BR-364
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-0.5 w-4 bg-emerald-400 inline-block" /> BR-317
                </span>
              </div>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl bg-[#070E1A] border border-white/5 p-2">
              <svg
                viewBox="0 0 800 460"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Mapa interativo dos 22 municípios do Acre atendidos pelo Rangel da BDY"
              >
                <defs>
                  <radialGradient id="acreMapGlow" cx="55%" cy="55%" r="60%">
                    <stop offset="0%" stopColor="#00C6FF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#070E1A" stopOpacity="0.05" />
                  </radialGradient>
                </defs>

                {/* Subtle grid lines */}
                <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
                  <line x1="0" y1="115" x2="800" y2="115" />
                  <line x1="0" y1="230" x2="800" y2="230" />
                  <line x1="0" y1="345" x2="800" y2="345" />
                  <line x1="200" y1="0" x2="200" y2="460" />
                  <line x1="400" y1="0" x2="400" y2="460" />
                  <line x1="600" y1="0" x2="600" y2="460" />
                </g>

                {/* Acre State Shape */}
                <polygon
                  points={borderPoints}
                  fill="url(#acreMapGlow)"
                  stroke="#00C6FF"
                  strokeOpacity="0.55"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Highway BR-364 */}
                <polyline
                  points={br364Points}
                  fill="none"
                  stroke="#FBBF24"
                  strokeOpacity="0.65"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />

                {/* Highway BR-317 */}
                <polyline
                  points={br317Points}
                  fill="none"
                  stroke="#34D399"
                  strokeOpacity="0.65"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                />

                {/* Labels for neighboring reference */}
                <text x="115" y="42" fill="#64748B" fontSize="11" fontWeight="600">
                  VALE DO JURUÁ
                </text>
                <text x="580" y="185" fill="#64748B" fontSize="11" fontWeight="600">
                  BAIXO ACRE
                </text>
                <text x="485" y="425" fill="#64748B" fontSize="11" fontWeight="600">
                  ALTO ACRE
                </text>

                {/* 22 Municipality Pins */}
                {ACRE_MUNICIPALITIES.map((city) => {
                  const { x, y } = projectAcreCoords(city.lat, city.lon);
                  const isSelected = city.id === selectedCity.id;
                  const dimmed =
                    activeRegion !== 'ALL' && city.regionId !== activeRegion && !isSelected;
                  const pinColor = ACRE_REGIONS[city.regionId].color;
                  const showLabel =
                    isSelected ||
                    city.isCapital ||
                    [
                      'cruzeiro-do-sul',
                      'tarauaca',
                      'feijo',
                      'sena-madureira',
                      'brasileia',
                      'acrelandia',
                      'xapuri',
                      'assis-brasil',
                      'santa-rosa-do-purus',
                      'jordao',
                    ].includes(city.id);

                  return (
                    <g
                      key={city.id}
                      onClick={() => setSelectedCityId(city.id)}
                      className="cursor-pointer"
                      style={{ opacity: dimmed ? 0.28 : 1 }}
                    >
                      {(isSelected || city.isCapital) && (
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 16 : 12}
                          fill={pinColor}
                          fillOpacity={isSelected ? 0.25 : 0.14}
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 8 : city.isCapital ? 7 : 5}
                        fill={isSelected ? '#FFFFFF' : pinColor}
                        stroke="#070B12"
                        strokeWidth="2"
                      />
                      {showLabel && (
                        <text
                          x={x + (city.id === 'mancio-lima' ? -8 : 9)}
                          y={y + (city.id === 'epitaciolandia' ? 14 : 4)}
                          textAnchor={city.id === 'mancio-lima' ? 'end' : 'start'}
                          fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                          fontSize={isSelected ? '12' : '10'}
                          fontWeight={isSelected || city.isCapital ? '700' : '500'}
                          className="pointer-events-none"
                        >
                          {city.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected City Spotlight Card */}
            <div className="mt-5 rounded-2xl border border-cyan-400/25 bg-[#070B12]/90 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${regionStyle.badgeBg}`}
                    >
                      {selectedCity.regionName}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {selectedCity.distanceFromCapital}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                    {selectedCity.name} – AC
                  </h3>
                </div>

                <a
                  href={cityWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      city: selectedCity.name,
                      ctaLocation: 'acre_map_city_cta',
                      intent: 'city_inquiry',
                    })
                  }
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:bg-[#2be06f]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Atendimento para {selectedCity.name}
                </a>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 pt-3 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <Navigation className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                  <span>{selectedCity.routeNote}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Truck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{selectedCity.highlights}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Directory of all 22 Municipalities */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0B1628] p-5 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg font-extrabold text-white">
                Todos os 22 municípios
              </h3>
              <span className="text-xs font-semibold text-cyan-300">
                {visibleCities.length} exibidos
              </span>
            </div>

            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                placeholder="Digite sua cidade no Acre..."
                className="w-full rounded-xl border border-white/15 bg-[#070B12] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[420px] overflow-y-auto pr-1">
              {visibleCities.map((city) => {
                const active = city.id === selectedCity.id;
                const dotColor = ACRE_REGIONS[city.regionId].color;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCityId(city.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs transition cursor-pointer ${
                      active
                        ? 'border-cyan-400 bg-cyan-500/15 text-white font-bold'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.07]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: dotColor }}
                      />
                      <span className="truncate">{city.name}</span>
                    </span>
                    {active && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-300" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-slate-300">
              <strong className="text-white">Mora no interior do Acre?</strong> Você não precisa
              viajar até Rio Branco só para simular ou aprovar ficha. Resolvo tudo com você pelo
              WhatsApp e já combinamos sua entrega ou retirada na Raviera BYD.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

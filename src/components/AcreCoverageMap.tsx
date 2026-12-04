import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import {
  CheckCircle2,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
  Search,
  Truck,
} from 'lucide-react';
import acreGeoJsonRaw from '../data/acreGeoJson.json';
import {
  ACRE_MUNICIPALITIES,
  ACRE_REGIONS,
  type AcreMunicipality,
  type AcreRegionId,
} from '../data/acreMunicipalities';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface AcreFeatureProps {
  codarea: string;
  name: string;
  cityId: string;
}

const ACRE_GEOJSON = acreGeoJsonRaw as FeatureCollection<Geometry, AcreFeatureProps>;

const CITY_BY_ID = new Map<string, AcreMunicipality>(
  ACRE_MUNICIPALITIES.map((c) => [c.id, c])
);

type BaseLayerMode = 'satellite' | 'dark';

export function AcreCoverageMap() {
  const [selectedCityId, setSelectedCityId] = useState<string>('rio-branco');
  const [activeRegion, setActiveRegion] = useState<AcreRegionId | 'ALL'>('ALL');
  const [citySearch, setCitySearch] = useState('');
  const [baseMode, setBaseMode] = useState<BaseLayerMode>('satellite');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const satGroupRef = useRef<L.LayerGroup | null>(null);
  const darkGroupRef = useRef<L.LayerGroup | null>(null);
  const fullBoundsRef = useRef<L.LatLngBounds | null>(null);
  const featureLayersRef = useRef<Map<string, L.Path>>(new Map());
  const selectedPinRef = useRef<L.CircleMarker | null>(null);
  const selectedCityIdRef = useRef<string>(selectedCityId);
  const activeRegionRef = useRef<AcreRegionId | 'ALL'>(activeRegion);
  const isInitialRegionEffect = useRef(true);
  const isInitialCityEffect = useRef(true);

  selectedCityIdRef.current = selectedCityId;
  activeRegionRef.current = activeRegion;

  const selectedCity: AcreMunicipality = useMemo(
    () => CITY_BY_ID.get(selectedCityId) || ACRE_MUNICIPALITIES[0],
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

  // Helper to style any municipality polygon based on current refs
  const getFeatureStyle = (cityId?: string): L.PathOptions => {
    const city = cityId ? CITY_BY_ID.get(cityId) : undefined;
    if (!city) return { color: '#00C6FF', weight: 1.4, fillColor: '#00C6FF', fillOpacity: 0.16 };

    const color = ACRE_REGIONS[city.regionId].color;
    const isSelected = city.id === selectedCityIdRef.current;
    const isInRegion =
      activeRegionRef.current === 'ALL' || city.regionId === activeRegionRef.current;

    return {
      color: isSelected ? '#FFFFFF' : color,
      weight: isSelected ? 2.8 : isInRegion ? 1.5 : 0.9,
      opacity: isSelected ? 1 : isInRegion ? 0.85 : 0.3,
      fillColor: color,
      fillOpacity: isSelected ? 0.42 : isInRegion ? 0.2 : 0.05,
    };
  };

  // 1. Initialize Leaflet Map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      zoomControl: false,
      attributionControl: true,
      minZoom: 5,
      maxZoom: 12,
      scrollWheelZoom: false,
    });
    map.attributionControl.setPrefix(false);
    mapRef.current = map;

    // Esri Public Satellite + Esri Reference Boundaries/Places (no API key required)
    const esriSat = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Esri • IBGE',
        className: 'acre-satellite-tiles',
        maxZoom: 14,
      }
    );
    const esriLabels = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      {
        opacity: 0.85,
        maxZoom: 14,
      }
    );
    const satGroup = L.layerGroup([esriSat, esriLabels]).addTo(map);
    satGroupRef.current = satGroup;

    // Esri Dark Gray Canvas + Dark Gray Reference (no API key required)
    const esriDarkBase = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Esri • IBGE',
        className: 'acre-dark-tiles',
        maxZoom: 14,
      }
    );
    const esriDarkRef = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
      {
        opacity: 0.9,
        maxZoom: 14,
      }
    );
    darkGroupRef.current = L.layerGroup([esriDarkBase, esriDarkRef]);

    // Official IBGE 22-Municipality GeoJSON Layer
    const geoLayer = L.geoJSON(ACRE_GEOJSON, {
      style: (feature) => getFeatureStyle(feature?.properties?.cityId),
      onEachFeature: (feature: Feature<Geometry, AcreFeatureProps>, layer) => {
        const cityId = feature.properties.cityId;
        const city = CITY_BY_ID.get(cityId);
        if (city && layer instanceof L.Path) {
          featureLayersRef.current.set(cityId, layer);
        }

        const labelHtml = city
          ? `<div style="font-size:12px;line-height:1.35;">
               <strong style="color:#fff;">${city.name} – AC</strong><br/>
               <span style="color:#67E8F9;font-size:11px;">${city.regionName}</span>
               <span style="color:#94A3B8;font-size:11px;"> • ${city.distanceFromCapital}</span>
             </div>`
          : `<strong>${feature.properties.name}</strong>`;

        layer.bindTooltip(labelHtml, {
          sticky: true,
          direction: 'top',
          offset: [0, -8],
          className: 'acre-map-tooltip',
        });

        layer.on({
          click: () => {
            if (cityId) setSelectedCityId(cityId);
          },
          mouseover: (e) => {
            const target = e.target as L.Path;
            target.setStyle({
              weight: 2.6,
              fillOpacity: 0.38,
              color: '#00C6FF',
            });
            target.bringToFront();
          },
          mouseout: (e) => {
            const target = e.target as L.Path;
            target.setStyle(getFeatureStyle(cityId));
            const selectedLayer = featureLayersRef.current.get(selectedCityIdRef.current);
            selectedLayer?.bringToFront();
          },
        });
      },
    }).addTo(map);
    geoLayerRef.current = geoLayer;

    // Markers layer on top of polygons
    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;

    const bounds = geoLayer.getBounds();
    fullBoundsRef.current = bounds;
    map.fitBounds(bounds, { padding: [18, 18] });

    return () => {
      featureLayersRef.current.clear();
      selectedPinRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 2. Switch Base Tile Layer (Satélite vs Mapa Escuro)
  useEffect(() => {
    const map = mapRef.current;
    const satGroup = satGroupRef.current;
    const darkGroup = darkGroupRef.current;
    if (!map || !satGroup || !darkGroup) return;

    if (baseMode === 'satellite') {
      if (map.hasLayer(darkGroup)) map.removeLayer(darkGroup);
      if (!map.hasLayer(satGroup)) satGroup.addTo(map);
    } else {
      if (map.hasLayer(satGroup)) map.removeLayer(satGroup);
      if (!map.hasLayer(darkGroup)) darkGroup.addTo(map);
    }
  }, [baseMode]);

  // 3. Sync polygon styles & 22 city markers + permanent label on selected pin
  useEffect(() => {
    const geoLayer = geoLayerRef.current;
    const markersLayer = markersLayerRef.current;
    if (!geoLayer || !markersLayer) return;

    geoLayer.eachLayer((layer) => {
      const geoFeature = (layer as L.GeoJSON & { feature?: Feature<Geometry, AcreFeatureProps> })
        .feature;
      const cityId = geoFeature?.properties?.cityId;
      if (!cityId || !(layer instanceof L.Path)) return;

      layer.setStyle(getFeatureStyle(cityId));
      if (cityId === selectedCityId) {
        layer.bringToFront();
      }
    });

    // Rebuild circle markers so selected pin always displays a clean label above it
    markersLayer.clearLayers();
    selectedPinRef.current = null;

    for (const city of ACRE_MUNICIPALITIES) {
      const isSelected = city.id === selectedCityId;
      const isInRegion = activeRegion === 'ALL' || city.regionId === activeRegion;
      const color = ACRE_REGIONS[city.regionId].color;

      if (isSelected || city.isCapital) {
        L.circleMarker([city.lat, city.lon], {
          radius: isSelected ? 14 : 10,
          color: isSelected ? '#00C6FF' : color,
          weight: 1.5,
          opacity: 0.75,
          fillColor: isSelected ? '#00C6FF' : color,
          fillOpacity: 0.24,
          interactive: false,
        }).addTo(markersLayer);
      }

      const pin = L.circleMarker([city.lat, city.lon], {
        radius: isSelected ? 8 : city.isCapital ? 6.5 : 5,
        color: '#070B12',
        weight: 2,
        opacity: isInRegion || isSelected ? 1 : 0.35,
        fillColor: isSelected ? '#FFFFFF' : color,
        fillOpacity: isInRegion || isSelected ? 0.95 : 0.35,
      });

      if (isSelected) {
        pin.bindTooltip(
          `<span style="font-size:12px;font-weight:800;color:#fff;">${city.name} – AC</span>` +
            `<span style="margin-left:6px;font-size:10px;font-weight:700;color:#67E8F9;">${city.regionName}</span>`,
          {
            permanent: true,
            direction: 'top',
            offset: [0, -14],
            className: 'acre-selected-label',
          }
        );
        selectedPinRef.current = pin;
      } else {
        pin.bindTooltip(
          `<div style="font-size:12px;line-height:1.35;">
             <strong style="color:#fff;">${city.name} – AC</strong><br/>
             <span style="color:#67E8F9;font-size:11px;">${city.regionName}</span>
             <span style="color:#94A3B8;font-size:11px;"> • ${city.distanceFromCapital}</span>
           </div>`,
          {
            direction: 'top',
            offset: [0, -8],
            className: 'acre-map-tooltip',
          }
        );
      }

      pin.on('click', () => setSelectedCityId(city.id));
      pin.addTo(markersLayer);
    }
  }, [selectedCityId, activeRegion]);

  // 4. Gently fit map bounds when changing Regional filter
  useEffect(() => {
    if (isInitialRegionEffect.current) {
      isInitialRegionEffect.current = false;
      return;
    }
    const map = mapRef.current;
    const fullBounds = fullBoundsRef.current;
    if (!map || !fullBounds) return;

    if (activeRegion === 'ALL') {
      map.flyToBounds(fullBounds, { padding: [18, 18], duration: 0.7 });
      return;
    }

    const regionBounds = L.latLngBounds([]);
    for (const city of ACRE_MUNICIPALITIES) {
      if (city.regionId !== activeRegion) continue;
      const poly = featureLayersRef.current.get(city.id);
      if (poly && 'getBounds' in poly && typeof (poly as L.Polygon).getBounds === 'function') {
        regionBounds.extend((poly as L.Polygon).getBounds());
      } else {
        regionBounds.extend([city.lat, city.lon]);
      }
    }
    if (regionBounds.isValid()) {
      map.flyToBounds(regionBounds, { padding: [26, 26], maxZoom: 8, duration: 0.7 });
    }
  }, [activeRegion]);

  // 5. Smoothly zoom into selected municipality and reveal label above pin right after zoom
  useEffect(() => {
    if (isInitialCityEffect.current) {
      isInitialCityEffect.current = false;
      return;
    }
    const map = mapRef.current;
    if (!map) return;

    const pin = selectedPinRef.current;
    pin?.closeTooltip();

    const revealLabel = () => {
      selectedPinRef.current?.openTooltip();
    };
    map.once('moveend', revealLabel);

    const poly = featureLayersRef.current.get(selectedCity.id);
    if (poly && 'getBounds' in poly && typeof (poly as L.Polygon).getBounds === 'function') {
      map.flyToBounds((poly as L.Polygon).getBounds(), {
        padding: [46, 46],
        maxZoom: 9,
        duration: 0.65,
      });
    } else {
      map.flyTo([selectedCity.lat, selectedCity.lon], 8, { duration: 0.65 });
    }

    return () => {
      map.off('moveend', revealLabel);
    };
  }, [selectedCity]);

  const handleResetView = () => {
    if (mapRef.current && fullBoundsRef.current) {
      mapRef.current.flyToBounds(fullBoundsRef.current, { padding: [18, 18], duration: 0.6 });
    }
  };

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
              Explore o mapa interativo oficial do Acre por satélite. Clique em qualquer município
              ou selecione sua cidade ao lado para aprovação online, avaliação de usado por vídeo e
              entrega combinada.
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
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: reg.color }} />
                {reg.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Interactive Leaflet Map (Satellite / Dark + Official IBGE 22 Municipal Borders) */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0B1628] p-4 sm:p-5 shadow-2xl">
            <div className="relative h-[400px] sm:h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 isolate">
              <div ref={mapContainerRef} className="acre-leaflet-container h-full w-full z-0" />

              {/* Top-left floating badge */}
              <div className="pointer-events-none absolute left-3 top-3 z-[400] flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#070B12]/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Acre (AC) — 22 municípios</span>
                </div>
              </div>

              {/* Top-right floating layer toggle & zoom controls */}
              <div className="absolute right-3 top-3 z-[400] flex flex-col items-end gap-2">
                <div className="inline-flex rounded-xl border border-white/15 bg-[#070B12]/85 p-1 backdrop-blur-md shadow-lg">
                  <button
                    type="button"
                    onClick={() => setBaseMode('satellite')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                      baseMode === 'satellite'
                        ? 'bg-cyan-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Satélite
                  </button>
                  <button
                    type="button"
                    onClick={() => setBaseMode('dark')}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                      baseMode === 'dark'
                        ? 'bg-cyan-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Escuro
                  </button>
                </div>

                <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#070B12]/85 backdrop-blur-md shadow-lg">
                  <button
                    type="button"
                    onClick={() => mapRef.current?.zoomIn()}
                    aria-label="Aproximar mapa"
                    className="flex h-8 w-8 items-center justify-center text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer border-b border-white/10"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => mapRef.current?.zoomOut()}
                    aria-label="Afastar mapa"
                    className="flex h-8 w-8 items-center justify-center text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer border-b border-white/10"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetView}
                    title="Ver todo o Acre"
                    aria-label="Ver todo o Acre"
                    className="flex h-8 w-8 items-center justify-center text-cyan-300 hover:bg-white/10 hover:text-cyan-200 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Selected City Spotlight Card */}
            <div className="mt-4 rounded-2xl border border-cyan-400/25 bg-[#070B12]/90 p-5">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[430px] overflow-y-auto pr-1">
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

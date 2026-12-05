import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import type { BydCarModel } from './data/cars';
import { SELLER } from './config/seller';
import { initTracking, trackEvent } from './lib/tracking';
import { resolveDeepLinkFromUrl } from './lib/deepLink';
import { OfferTicker } from './components/OfferTicker';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { TrustBar } from './components/TrustBar';
import { CatalogSection } from './components/CatalogSection';
import { ModelComparator } from './components/ModelComparator';
import { AcreEconomyCalculator } from './components/AcreEconomyCalculator';
import { TradeInAndTestDrive } from './components/TradeInAndTestDrive';
import { AboutRangelAndTech } from './components/AboutRangelAndTech';
import { AcreFaqSection } from './components/AcreFaqSection';
import { DealershipLocation } from './components/DealershipLocation';
import { Footer } from './components/Footer';
import { FloatingConcierge } from './components/FloatingConcierge';
import { CarDetailModal } from './components/CarDetailModal';

const AcreCoverageMap = lazy(() =>
  import('./components/AcreCoverageMap').then((m) => ({ default: m.AcreCoverageMap }))
);

function AcreMapSkeleton() {
  return (
    <section
      id="mapa-acre"
      className="bg-gradient-to-b from-[#091220] to-[#070B12] py-16 sm:py-20 text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#0B1628] p-8 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
          <p className="mt-3 text-sm font-semibold text-slate-300">
            Carregando mapa interativo dos 22 municípios do Acre...
          </p>
        </div>
      </div>
    </section>
  );
}

export function App() {
  const deepLink = useMemo(() => resolveDeepLinkFromUrl(), []);
  const [selectedCar, setSelectedCar] = useState<BydCarModel | null>(() =>
    deepLink.car && deepLink.autoOpenModal ? deepLink.car : null
  );
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(0);
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    if (deepLink.car && deepLink.car.id !== 'song-pro') {
      return [deepLink.car.id, 'song-pro'];
    }
    return ['dolphin-mini', 'song-pro'];
  });

  useEffect(() => {
    initTracking();
    if (deepLink.car) {
      document.title = `${deepLink.car.name} no Acre | ${SELLER.brandName} • ${SELLER.dealership}`;
      trackEvent('deep_link_landing', {
        car_slug: deepLink.car.slug,
        car_name: deepLink.car.name,
        auto_open_modal: deepLink.autoOpenModal,
      });
    }
  }, [deepLink]);

  const handleOpenCarDetails = (car: BydCarModel, initialColorIdx = 0) => {
    setSelectedColorIdx(initialColorIdx);
    setSelectedCar(car);
  };

  const handleToggleCompare = (carId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        return prev.length > 2 ? prev.filter((id) => id !== carId) : prev;
      }
      if (prev.length >= 3) {
        return [prev[1], prev[2], carId];
      }
      return [...prev, carId];
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B12]">
      <OfferTicker />
      <Header />

      <main className="flex-1">
        <HeroShowcase
          initialCarId={deepLink.car?.id}
          onSelectCar={(car) => handleOpenCarDetails(car, 0)}
        />
        <TrustBar />
        <CatalogSection
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenDetails={handleOpenCarDetails}
        />
        <ModelComparator compareIds={compareIds} onSetCompareIds={setCompareIds} />
        <AcreEconomyCalculator initialCarId={deepLink.car?.id} />
        <Suspense fallback={<AcreMapSkeleton />}>
          <AcreCoverageMap />
        </Suspense>
        <TradeInAndTestDrive initialCarName={deepLink.car?.name} />
        <AboutRangelAndTech />
        <AcreFaqSection />
        <DealershipLocation />
      </main>

      <Footer />
      <FloatingConcierge />

      <CarDetailModal
        car={selectedCar}
        initialColorIdx={selectedColorIdx}
        onClose={() => setSelectedCar(null)}
      />
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import type { BydCarModel } from './data/cars';
import { initTracking } from './lib/tracking';
import { OfferTicker } from './components/OfferTicker';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { TrustBar } from './components/TrustBar';
import { CatalogSection } from './components/CatalogSection';
import { ModelComparator } from './components/ModelComparator';
import { AcreEconomyCalculator } from './components/AcreEconomyCalculator';
import { AcreCoverageMap } from './components/AcreCoverageMap';
import { TradeInAndTestDrive } from './components/TradeInAndTestDrive';
import { AboutRangelAndTech } from './components/AboutRangelAndTech';
import { DealershipLocation } from './components/DealershipLocation';
import { Footer } from './components/Footer';
import { FloatingConcierge } from './components/FloatingConcierge';
import { CarDetailModal } from './components/CarDetailModal';

export function App() {
  const [selectedCar, setSelectedCar] = useState<BydCarModel | null>(null);
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(0);
  const [compareIds, setCompareIds] = useState<string[]>(['dolphin-mini', 'song-pro']);

  useEffect(() => {
    initTracking();
  }, []);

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
        <HeroShowcase onSelectCar={(car) => handleOpenCarDetails(car, 0)} />
        <TrustBar />
        <CatalogSection
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenDetails={handleOpenCarDetails}
        />
        <ModelComparator compareIds={compareIds} onSetCompareIds={setCompareIds} />
        <AcreEconomyCalculator />
        <AcreCoverageMap />
        <TradeInAndTestDrive />
        <AboutRangelAndTech />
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

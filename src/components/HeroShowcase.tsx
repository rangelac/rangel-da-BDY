import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BatteryCharging,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { BYD_CARS, type BydCarModel } from '../data/cars';
import { SELLER } from '../config/seller';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface HeroShowcaseProps {
  initialCarId?: string;
  onSelectCar: (car: BydCarModel) => void;
}

export function HeroShowcase({ initialCarId, onSelectCar }: HeroShowcaseProps) {
  const spotlightCars = useMemo(() => {
    const base = BYD_CARS.filter((c) => c.featuredHero);
    if (initialCarId) {
      const target = BYD_CARS.find((c) => c.id === initialCarId);
      if (target && !base.some((c) => c.id === target.id)) {
        return [target, ...base];
      }
    }
    return base;
  }, [initialCarId]);

  const [activeIndex, setActiveIndex] = useState<number>(() => {
    if (!initialCarId) return 0;
    const idx = spotlightCars.findIndex((c) => c.id === initialCarId);
    return idx >= 0 ? idx : 0;
  });
  const [paused, setPaused] = useState<boolean>(Boolean(initialCarId));

  useEffect(() => {
    if (paused || spotlightCars.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % spotlightCars.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, spotlightCars.length]);

  const activeCar = spotlightCars[activeIndex] || BYD_CARS[0];
  const isDeepLinkedActive = Boolean(initialCarId && activeCar.id === initialCarId);

  const carWhatsappHref = buildWhatsAppUrl(
    `Olá Rangel! Vi o ${activeCar.name} (${activeCar.priceFormatted}) em destaque no seu site e quero receber a condição especial da Raviera BYD Rio Branco.`
  );

  const testDriveHref = buildWhatsAppUrl(
    `Olá Rangel! Quero agendar um Test-Drive do ${activeCar.name} na Raviera BYD em Rio Branco.`
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#070B12] text-white pt-8 pb-14 sm:pt-12 sm:pb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!initialCarId) setPaused(false);
      }}
    >
      {/* Background cinematic glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-[#0066FF]/20 blur-[130px]" />
        <div className="absolute top-12 right-10 h-[380px] w-[380px] rounded-full bg-[#00C6FF]/15 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Specialist positioning + Active Vehicle */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              <span>Raviera BYD • Rio Branco (AC) • Atendimento nos 22 municípios</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.08] tracking-tight text-white">
                {SELLER.brandName}:{' '}
                <span className="bg-gradient-to-r from-[#00C6FF] via-[#4FE3FF] to-white bg-clip-text text-transparent">
                  o seu Especialista BYD no Acre.
                </span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Toda a linha <strong>BYD 0km</strong> com atendimento VIP sem burocracia na{' '}
                <strong className="text-white">Raviera BYD Rio Branco</strong>. Simule parcelas e
                economia, avalie seu usado na troca e fale direto comigo pelo WhatsApp.
              </p>
            </div>

            {/* Active Spotlight Car Card */}
            <div
              className={`rounded-2xl border p-4 sm:p-5 backdrop-blur-md transition-colors ${
                isDeepLinkedActive
                  ? 'border-cyan-400/50 bg-cyan-500/[0.07]'
                  : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  {isDeepLinkedActive && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-400/30">
                      <Sparkles className="h-3 w-3" />
                      Oferta selecionada
                    </span>
                  )}
                  <span className="rounded-full bg-[#00C6FF]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 border border-cyan-400/30">
                    {activeCar.powertrainLabel}
                  </span>
                  {activeCar.badge && (
                    <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 border border-amber-400/25">
                      {activeCar.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-slate-400">
                  A partir de{' '}
                  <strong className="text-base sm:text-lg text-white font-display">
                    {activeCar.priceFormatted}
                  </strong>
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {activeCar.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{activeCar.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCar(activeCar)}
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 cursor-pointer"
                >
                  Ver ficha & cores
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center sm:text-left">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Potência</p>
                  <p className="text-xs sm:text-sm font-bold text-white">{activeCar.specs.power}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Autonomia</p>
                  <p className="text-xs sm:text-sm font-bold text-cyan-300">
                    {activeCar.specs.combinedRange || activeCar.specs.electricRange}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Bateria</p>
                  <p className="text-xs sm:text-sm font-bold text-white">{activeCar.specs.battery}</p>
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={carWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  handleWhatsAppLeadClick({
                    carName: activeCar.name,
                    estimatedValue: activeCar.startingPrice,
                    ctaLocation: isDeepLinkedActive ? 'hero_deeplink_car' : 'hero_primary_car',
                  })
                }
                className="animate-pulse-glow inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-sm sm:text-base font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:bg-[#2ee272] active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>Consultar {activeCar.name} no WhatsApp</span>
              </a>

              <a
                href={testDriveHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  handleWhatsAppLeadClick({
                    carName: activeCar.name,
                    estimatedValue: activeCar.startingPrice,
                    ctaLocation: 'hero_test_drive',
                    intent: 'test_drive',
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-4 text-sm font-bold text-cyan-200 transition hover:bg-cyan-500/20 hover:text-white"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Agendar Test-Drive</span>
              </a>

              <a
                href="#economia"
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span>Simular parcelas</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Model Switcher Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Destaques:
              </span>
              {spotlightCars.map((car, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveIndex(index);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#00C6FF] to-[#0066FF] text-white shadow-md shadow-cyan-500/25'
                        : 'border border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {car.name.replace('BYD ', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Stage with Active Car + Rangel Specialist Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#0E182A] to-[#080E18] p-4 sm:p-6 shadow-2xl overflow-hidden">
              <div className="pointer-events-none absolute inset-x-8 bottom-24 h-24 rounded-full bg-[#00C6FF]/20 blur-2xl" />

              {/* Car Visual */}
              <div className="relative flex flex-col items-center justify-center pt-2 pb-4 sm:pb-6">
                <div className="flex w-full items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
                    <Zap className="h-3.5 w-3.5" />
                    Showroom Digital Raviera BYD
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                    <BatteryCharging className="h-3.5 w-3.5" />
                    Bateria Blade 8 anos garantia
                  </span>
                </div>

                <div className="relative flex h-52 sm:h-72 w-full items-center justify-center">
                  <img
                    key={activeCar.id}
                    src={activeCar.image}
                    alt={activeCar.name}
                    className="max-h-full w-auto object-contain drop-shadow-[0_24px_34px_rgba(0,198,255,0.22)] transition-all duration-500"
                  />
                </div>
              </div>

              {/* Integrated Rangel Specialist Card */}
              <div className="relative mt-2 flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-cyan-400/25 bg-[#070C15]/90 p-3.5 sm:p-4 backdrop-blur-md">
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-cyan-500/25 to-blue-700/20 border border-white/15">
                  <div className="pointer-events-none absolute inset-1 rounded-full bg-cyan-400/30 blur-xl animate-portrait-halo" />
                  <img
                    src={SELLER.heroPortrait}
                    alt="Rangel da BYD - Consultor Especialista BYD na Raviera Rio Branco"
                    className="relative z-10 h-full w-full object-cover object-top animate-portrait-float"
                  />
                  <span
                    title="Online agora no WhatsApp"
                    className="absolute bottom-1.5 right-1.5 z-20 h-3.5 w-3.5 rounded-full bg-[#25D366] ring-2 ring-[#070C15]"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-400/25 mb-1">
                    <Award className="h-3 w-3" />
                    Consultor Oficial • Raviera BYD Rio Branco
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-white">
                    {SELLER.brandName}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Atendimento direto comigo — sem robô e sem fila. Negociação transparente para
                    Rio Branco e todos os 22 municípios do Acre.
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px] text-slate-300">
                    <span className="inline-flex items-center gap-1 text-cyan-300 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      WhatsApp: {SELLER.whatsappDisplay}
                    </span>
                    <span className="text-slate-500">•</span>
                    <a
                      href={SELLER.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-300 hover:underline font-semibold"
                    >
                      {SELLER.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

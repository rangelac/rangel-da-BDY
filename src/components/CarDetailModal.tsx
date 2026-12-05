import { useEffect, useState } from 'react';
import {
  BatteryCharging,
  CalendarCheck,
  Check,
  CheckCircle2,
  CreditCard,
  Gauge,
  Link2,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import type { BydCarModel } from '../data/cars';
import { SELLER } from '../config/seller';
import { buildCarDirectUrl } from '../lib/deepLink';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface CarDetailModalProps {
  car: BydCarModel | null;
  initialColorIdx?: number;
  onClose: () => void;
}

export function CarDetailModal({ car, initialColorIdx = 0, onClose }: CarDetailModalProps) {
  const [selectedVersionIdx, setSelectedVersionIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(initialColorIdx);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setSelectedVersionIdx(0);
    setSelectedColorIdx(initialColorIdx);
    setCopiedLink(false);
  }, [car?.id, initialColorIdx]);

  useEffect(() => {
    if (!car) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [car, onClose]);

  if (!car) return null;

  const activeVersion = car.versions[selectedVersionIdx] || car.versions[0];
  const activeColor = car.colors[selectedColorIdx] || car.colors[0];

  const quoteUrl = buildWhatsAppUrl(
    `Olá Rangel! Quero uma cotação atualizada do *${car.name}* (${activeVersion.name} • Cor ${activeColor.name}) na Raviera BYD Rio Branco.`
  );
  const testDriveUrl = buildWhatsAppUrl(
    `Olá Rangel! Quero agendar um *Test-Drive* do *${car.name}* (${activeVersion.name}) na Raviera BYD em Rio Branco.`
  );
  const financeUrl = buildWhatsAppUrl(
    `Olá Rangel! Quero simular *financiamento* para o *${car.name}* (${activeVersion.name} • Cor ${activeColor.name}).`
  );
  const tradeInUrl = buildWhatsAppUrl(
    `Olá Rangel! Quero avaliar meu carro atual *na troca* por um *${car.name}* (${activeVersion.name} • Cor ${activeColor.name}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes do ${car.name}`}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="sticky top-3 float-right mr-3 mt-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/90 text-white hover:bg-slate-800 cursor-pointer shadow-md"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Official BYD per-color photo + color swatches + Acre pitch */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-100 to-slate-50 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-cyan-600 px-3 py-1 text-[11px] font-bold text-white">
                  {car.powertrainLabel}
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 border border-slate-200">
                  {car.bodyStyle} • {car.seats} lugares
                </span>
              </div>

              <div className="relative my-5 flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-[#D2D5D9] shadow-inner">
                <img
                  key={activeColor.image}
                  src={activeColor.image}
                  alt={`${car.name} - ${activeColor.name}`}
                  className={`h-full w-full ${
                    activeColor.image.includes('/colors/')
                      ? 'object-cover object-center'
                      : 'object-contain p-4'
                  }`}
                />
              </div>

              {/* Color selector */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Cor selecionada: <span className="text-slate-900">{activeColor.name}</span>
                  </p>
                  {activeColor.image.includes('/colors/') && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Foto oficial BYD
                    </span>
                  )}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {car.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                        idx === selectedColorIdx
                          ? 'border-cyan-600 bg-cyan-50 text-cyan-900 ring-2 ring-cyan-500/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#070B12] p-4 text-white">
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                Visão do Rangel para o Acre
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">{car.acrePitch}</p>
            </div>
          </div>

          {/* Right: Version selector + Specs + 4 WhatsApp CTAs */}
          <div className="lg:col-span-7 p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pr-8">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {car.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{car.tagline}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(buildCarDirectUrl(car.slug));
                    setCopiedLink(true);
                    window.setTimeout(() => setCopiedLink(false), 2500);
                  } catch {
                    // ignore clipboard restrictions
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-cyan-500 hover:bg-cyan-50 hover:text-cyan-800 cursor-pointer"
                title="Copiar link direto deste modelo para anúncios ou WhatsApp"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Link copiado!</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-cyan-600" />
                    <span>Copiar link direto</span>
                  </>
                )}
              </button>
            </div>

            {/* Version Selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Escolha a versão desejada
              </p>
              <div className="space-y-2">
                {car.versions.map((ver, idx) => (
                  <button
                    key={ver.name}
                    type="button"
                    onClick={() => setSelectedVersionIdx(idx)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                      idx === selectedVersionIdx
                        ? 'border-cyan-600 bg-cyan-50/70 ring-2 ring-cyan-500/15'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-slate-900">
                        {ver.name}
                      </span>
                      <span className="font-display text-sm font-extrabold text-cyan-700">
                        {ver.priceFormatted}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{ver.highlight}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <Zap className="h-3.5 w-3.5 text-cyan-600" /> Potência
                </div>
                <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900">{car.specs.power}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <Gauge className="h-3.5 w-3.5 text-cyan-600" /> 0 a 100 km/h
                </div>
                <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900">
                  {car.specs.zeroToHundred}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <BatteryCharging className="h-3.5 w-3.5 text-cyan-600" /> Bateria Blade
                </div>
                <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900">
                  {car.specs.battery}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-600" /> Autonomia
                </div>
                <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900">
                  {car.specs.combinedRange || car.specs.electricRange}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 border border-slate-100 col-span-2">
                <div className="text-[11px] font-semibold text-slate-500">Recarga & Tração</div>
                <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900">
                  {car.specs.charging} • {car.specs.drive}
                </p>
              </div>
            </div>

            {/* Key Highlights */}
            <ul className="space-y-1.5">
              {car.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 4 Contextual WhatsApp Actions */}
            <div className="border-t border-slate-200 pt-4">
              <p className="text-xs font-bold text-slate-800 mb-2.5">
                Falar direto com {SELLER.brandName} ({SELLER.whatsappDisplay}) já com este carro
                selecionado:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      carName: car.name,
                      carVersion: activeVersion.name,
                      carColor: activeColor.name,
                      estimatedValue: car.startingPrice,
                      ctaLocation: 'modal_quote',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-[#2be06f]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  Receber Cotação Atualizada
                </a>

                <a
                  href={testDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      carName: car.name,
                      carVersion: activeVersion.name,
                      carColor: activeColor.name,
                      estimatedValue: car.startingPrice,
                      ctaLocation: 'modal_test_drive',
                      intent: 'test_drive',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-slate-800"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0 text-cyan-300" />
                  Agendar Test-Drive na Raviera
                </a>

                <a
                  href={financeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      carName: car.name,
                      carVersion: activeVersion.name,
                      carColor: activeColor.name,
                      estimatedValue: car.startingPrice,
                      ctaLocation: 'modal_financing',
                      intent: 'financing',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-cyan-600 hover:text-cyan-800"
                >
                  <CreditCard className="h-4 w-4 shrink-0 text-cyan-600" />
                  Simular Financiamento
                </a>

                <a
                  href={tradeInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleWhatsAppLeadClick({
                      carName: car.name,
                      carVersion: activeVersion.name,
                      carColor: activeColor.name,
                      estimatedValue: car.startingPrice,
                      ctaLocation: 'modal_trade_in',
                      intent: 'trade_in',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-emerald-600 hover:text-emerald-800"
                >
                  <RefreshCw className="h-4 w-4 shrink-0 text-emerald-600" />
                  Usar Meu Carro na Troca
                </a>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                * Valores exibidos como referência de tabela nacional, sujeitos a variação por lote,
                versão e campanha vigente na Raviera BYD Rio Branco.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

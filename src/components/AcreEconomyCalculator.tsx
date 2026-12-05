import { useMemo, useState } from 'react';
import {
  Calculator,
  CreditCard,
  Fuel,
  MessageCircle,
  TrendingDown,
  Wallet,
  Zap,
} from 'lucide-react';
import { BYD_CARS } from '../data/cars';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface AcreEconomyCalculatorProps {
  initialCarId?: string;
}

const TERM_OPTIONS = [24, 36, 48, 60] as const;

const RATE_OPTIONS = [
  { value: 0.0099, label: '0,99% a.m.', hint: 'Campanha' },
  { value: 0.0149, label: '1,49% a.m.', hint: 'Média' },
  { value: 0.0189, label: '1,89% a.m.', hint: 'Conserv.' },
] as const;

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export function AcreEconomyCalculator({ initialCarId }: AcreEconomyCalculatorProps) {
  const [selectedCarId, setSelectedCarId] = useState(initialCarId || 'dolphin-mini');
  const [downPaymentRatio, setDownPaymentRatio] = useState(0.3);
  const [months, setMonths] = useState<number>(48);
  const [monthlyRate, setMonthlyRate] = useState<number>(0.0149);

  const [kmPerMonth, setKmPerMonth] = useState(1500);
  const [gasPrice, setGasPrice] = useState(7.49);
  const [kmPerLiter, setKmPerLiter] = useState(9);

  const targetCar = useMemo(
    () => BYD_CARS.find((c) => c.id === selectedCarId) || BYD_CARS[0],
    [selectedCarId]
  );

  const calc = useMemo(() => {
    const carPrice = targetCar.startingPrice;
    const downPayment = Math.round((carPrice * downPaymentRatio) / 1000) * 1000;
    const financedAmount = Math.max(0, carPrice - downPayment);

    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyInstallment =
      financedAmount > 0 ? (financedAmount * (monthlyRate * factor)) / (factor - 1) : 0;

    const monthlyGasCost = (kmPerMonth / kmPerLiter) * gasPrice;
    const monthlyBydCost = kmPerMonth * targetCar.energyCostPerKm;
    const monthlySavings = Math.max(0, monthlyGasCost - monthlyBydCost);

    const savingsCoverPct =
      monthlyInstallment > 0
        ? Math.min(100, Math.round((monthlySavings / monthlyInstallment) * 100))
        : 100;
    const netMonthlyCost = Math.max(0, monthlyInstallment - monthlySavings);

    const annualSavings = monthlySavings * 12;
    const fiveYearSavings = monthlySavings * 60;

    return {
      carPrice,
      downPayment,
      downPaymentPct: Math.round(downPaymentRatio * 100),
      financedAmount,
      monthlyInstallment,
      monthlyGasCost,
      monthlyBydCost,
      monthlySavings,
      savingsCoverPct,
      netMonthlyCost,
      annualSavings,
      fiveYearSavings,
    };
  }, [targetCar, downPaymentRatio, months, monthlyRate, kmPerMonth, gasPrice, kmPerLiter]);

  const maxDownPayment = Math.round((targetCar.startingPrice * 0.7) / 1000) * 1000;

  const simulatorWhatsappHref = buildWhatsAppUrl(
    `Olá Rangel! Fiz a simulação de Parcelas + Economia no Acre pelo seu site:\n` +
      `• Modelo: *${targetCar.name}* (ref. ${targetCar.priceFormatted})\n` +
      `• Entrada / Usado na troca: ${formatBRL(calc.downPayment)} (${calc.downPaymentPct}%)\n` +
      `• Plano estimado: ${months}x de ${formatBRL(calc.monthlyInstallment)}/mês\n` +
      `• Rodagem: ${kmPerMonth.toLocaleString('pt-BR')} km/mês (gasolina R$ ${gasPrice
        .toFixed(2)
        .replace('.', ',')}/L, ${kmPerLiter} km/L)\n` +
      `• Economia estimada no posto: ${formatBRL(calc.monthlySavings)}/mês (${calc.savingsCoverPct}% da parcela!)\n` +
      `• Custo real líquido estimado: ${formatBRL(calc.netMonthlyCost)}/mês\n` +
      `Quero receber uma simulação oficial com meu CPF/CNPJ na Raviera BYD!`
  );

  return (
    <section id="economia" className="relative overflow-hidden bg-[#070B12] py-16 sm:py-20 text-white">
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#00C6FF]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
            <Calculator className="h-3.5 w-3.5" />
            SIMULADOR DE PARCELAS + ECONOMIA NO ACRE
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Veja quanto da parcela a sua economia de gasolina já paga no Acre
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Simule sua entrada (ou carro usado na troca) e o prazo de financiamento junto com o
            gasto mensal no posto. Descubra o{' '}
            <strong className="text-cyan-300">custo real líquido no seu bolso</strong>.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0D1524] p-6 sm:p-7 space-y-6">
            {/* 1. Model */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                1. Escolha o modelo BYD
              </label>
              <select
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-[#070B12] px-4 py-3 text-sm font-bold text-white focus:border-cyan-400 focus:outline-none"
              >
                {BYD_CARS.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name} — {car.powertrainLabel} ({car.priceFormatted})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Down payment / Trade-in */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-2">
                <span className="font-semibold text-slate-200">
                  2. Entrada ou carro usado na troca
                </span>
                <span className="font-display text-lg font-extrabold text-emerald-300">
                  {formatBRL(calc.downPayment)}{' '}
                  <span className="text-xs font-semibold text-slate-400">
                    ({calc.downPaymentPct}%)
                  </span>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={maxDownPayment}
                step={1000}
                value={calc.downPayment}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setDownPaymentRatio(Math.min(0.7, Math.max(0, val / targetCar.startingPrice)));
                }}
                className="w-full accent-[#25D366] cursor-pointer"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400">
                  Saldo financiado: <strong className="text-white">{formatBRL(calc.financedAmount)}</strong>
                </span>
                <div className="flex items-center gap-1.5">
                  {[0.2, 0.3, 0.5].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDownPaymentRatio(pct)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                        Math.abs(downPaymentRatio - pct) < 0.03
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-white/10 text-slate-300 hover:bg-white/15'
                      }`}
                    >
                      {Math.round(pct * 100)}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Term + Rate */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-bold text-slate-300 mb-2">
                  3. Prazo do financiamento
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {TERM_OPTIONS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setMonths(t)}
                      className={`rounded-xl py-2 text-xs font-extrabold transition cursor-pointer border ${
                        months === t
                          ? 'border-cyan-400 bg-cyan-500/20 text-white'
                          : 'border-white/10 bg-[#070B12] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {t}x
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-300 mb-2">
                  4. Taxa estimada (Tabela Price)
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {RATE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMonthlyRate(opt.value)}
                      className={`rounded-xl px-2 py-1.5 text-center transition cursor-pointer border ${
                        monthlyRate === opt.value
                          ? 'border-cyan-400 bg-cyan-500/20 text-white'
                          : 'border-white/10 bg-[#070B12] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <span className="block text-[11px] font-extrabold">{opt.label}</span>
                      <span className="block text-[9px] text-slate-400">{opt.hint}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. Fuel savings sliders */}
            <div className="border-t border-white/10 pt-5 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-semibold text-slate-200">5. Quanto você roda por mês?</span>
                  <span className="font-display text-lg font-extrabold text-cyan-300">
                    {kmPerMonth.toLocaleString('pt-BR')} km/mês
                  </span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={kmPerMonth}
                  onChange={(e) => setKmPerMonth(Number(e.target.value))}
                  className="w-full accent-[#00C6FF] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>300 km (urbano leve)</span>
                  <span>1.500 km (média AC)</span>
                  <span>5.000 km (estrada / app)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-200">Gasolina no Acre</span>
                    <span className="font-display text-base font-extrabold text-amber-300">
                      R$ {gasPrice.toFixed(2).replace('.', ',')}/L
                    </span>
                  </div>
                  <input
                    type="range"
                    min={6.2}
                    max={9.0}
                    step={0.05}
                    value={gasPrice}
                    onChange={(e) => setGasPrice(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-200">Consumo carro atual</span>
                    <span className="font-display text-base font-extrabold text-slate-100">
                      {kmPerLiter} km/L
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={16}
                    step={0.5}
                    value={kmPerLiter}
                    onChange={(e) => setKmPerLiter(Number(e.target.value))}
                    className="w-full accent-slate-300 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Result Card: Installment + Savings Offset */}
          <div className="lg:col-span-5 rounded-3xl border border-cyan-400/30 bg-gradient-to-b from-[#0E1B30] to-[#08101D] p-6 sm:p-7 flex flex-col justify-between shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <CreditCard className="h-4 w-4" />
                  Parcela x Economia
                </span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-extrabold text-emerald-300 border border-emerald-400/30">
                  Economia paga {calc.savingsCoverPct}%
                </span>
              </div>

              {/* Installment & Fuel Savings breakdown */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#070B12]/70 p-3.5">
                  <p className="text-[11px] text-slate-400">Parcela estimada ({months}x)</p>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                    {formatBRL(calc.monthlyInstallment)}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3.5">
                  <p className="text-[11px] text-emerald-200 inline-flex items-center gap-1">
                    <TrendingDown className="h-3 w-3" /> Economia no posto
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-emerald-300 mt-0.5">
                    −{formatBRL(calc.monthlySavings)}
                  </p>
                </div>
              </div>

              {/* Highlight: Net Effective Monthly Cost */}
              <div className="rounded-2xl border border-cyan-400/35 bg-gradient-to-r from-cyan-500/15 to-blue-600/15 p-4">
                <div className="flex items-center justify-between text-xs text-cyan-200 mb-1">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    <Wallet className="h-3.5 w-3.5" />
                    Custo real líquido no bolso
                  </span>
                  <span>Parcela − Economia</span>
                </div>
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  {formatBRL(calc.netMonthlyCost)}
                  <span className="text-sm font-medium text-slate-300">/mês</span>
                </p>
                <div className="mt-2.5 h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#25D366] to-[#00C6FF] transition-all duration-300"
                    style={{ width: `${Math.max(6, calc.savingsCoverPct)}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-300">
                  A economia mensal de combustível abate{' '}
                  <strong className="text-emerald-300">{calc.savingsCoverPct}%</strong> da parcela
                  estimada do seu {targetCar.name}.
                </p>
              </div>

              {/* Combustão vs BYD monthly bar */}
              <div className="space-y-2.5 rounded-2xl bg-[#070B12]/70 p-4 border border-white/10">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="inline-flex items-center gap-1 text-rose-300 font-semibold">
                      <Fuel className="h-3.5 w-3.5" /> Gasto mensal na gasolina
                    </span>
                    <span className="font-bold text-white">
                      {formatBRL(calc.monthlyGasCost)}/mês
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="inline-flex items-center gap-1 text-cyan-300 font-semibold">
                      <Zap className="h-3.5 w-3.5" /> Energia / uso {targetCar.name}
                    </span>
                    <span className="font-bold text-cyan-300">
                      {formatBRL(calc.monthlyBydCost)}/mês
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00C6FF] to-[#25D366] transition-all duration-300"
                      style={{
                        width: `${Math.max(
                          8,
                          Math.min(100, Math.round((calc.monthlyBydCost / calc.monthlyGasCost) * 100))
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-[11px] text-slate-400">Economia em 1 ano</p>
                  <p className="font-display text-lg font-extrabold text-emerald-300 mt-0.5">
                    {formatBRL(calc.annualSavings)}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <p className="text-[11px] text-slate-400">Economia em 5 anos</p>
                  <p className="font-display text-lg font-extrabold text-cyan-300 mt-0.5">
                    {formatBRL(calc.fiveYearSavings)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={simulatorWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  handleWhatsAppLeadClick({
                    carName: targetCar.name,
                    estimatedValue: Math.round(calc.monthlyInstallment),
                    ctaLocation: 'financing_economy_simulator',
                    intent: `financing_${months}x`,
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-4 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-[#2be06f]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                Enviar simulação completa pro Rangel
              </a>
              <p className="text-[10px] leading-relaxed text-slate-400 text-center">
                * Simulação ilustrativa (Tabela Price). Taxas, IOF e aprovação variam conforme
                análise de crédito e campanha vigente na Raviera BYD Rio Branco.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

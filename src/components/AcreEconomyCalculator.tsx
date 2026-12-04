import { useMemo, useState } from 'react';
import { Calculator, Fuel, MessageCircle, TrendingDown, Zap } from 'lucide-react';
import { BYD_CARS } from '../data/cars';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export function AcreEconomyCalculator() {
  const [kmPerMonth, setKmPerMonth] = useState(1500);
  const [gasPrice, setGasPrice] = useState(7.49);
  const [kmPerLiter, setKmPerLiter] = useState(9);
  const [selectedCarId, setSelectedCarId] = useState('dolphin-mini');

  const targetCar = useMemo(
    () => BYD_CARS.find((c) => c.id === selectedCarId) || BYD_CARS[0],
    [selectedCarId]
  );

  const calc = useMemo(() => {
    const monthlyGasCost = (kmPerMonth / kmPerLiter) * gasPrice;
    const monthlyBydCost = kmPerMonth * targetCar.energyCostPerKm;
    const monthlySavings = Math.max(0, monthlyGasCost - monthlyBydCost);
    const annualSavings = monthlySavings * 12;
    const fiveYearSavings = monthlySavings * 60;
    const pctSaved = monthlyGasCost > 0 ? Math.round((monthlySavings / monthlyGasCost) * 100) : 0;

    return {
      monthlyGasCost,
      monthlyBydCost,
      monthlySavings,
      annualSavings,
      fiveYearSavings,
      pctSaved,
    };
  }, [kmPerMonth, gasPrice, kmPerLiter, targetCar]);

  const simulatorWhatsappHref = buildWhatsAppUrl(
    `Olá Rangel! Fiz a simulação de economia no Acre pelo seu site:\n` +
      `• Modelo desejado: ${targetCar.name}\n` +
      `• Rodagem: ${kmPerMonth} km/mês (gasolina a R$ ${gasPrice.toFixed(2).replace('.', ',')}/L, média ${kmPerLiter} km/L)\n` +
      `• Economia estimada: ${formatBRL(calc.monthlySavings)}/mês (${formatBRL(calc.annualSavings)}/ano)\n` +
      `Quero saber a parcela e condição desse carro na Raviera BYD!`
  );

  return (
    <section id="economia" className="relative overflow-hidden bg-[#070B12] py-16 sm:py-20 text-white">
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#00C6FF]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
            <Calculator className="h-3.5 w-3.5" />
            CALCULADORA DE ECONOMIA DO ACRE
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Quanto você deixa no posto todo mês no Acre?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Com o preço da gasolina em Rio Branco e no interior, muitas vezes a{' '}
            <strong className="text-cyan-300">economia mensal paga boa parte da parcela</strong> do
            seu BYD novo. Faça a conta agora:
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0D1524] p-6 sm:p-7 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                1. Escolha o BYD para simular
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

            {/* Slider KM */}
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-semibold text-slate-200">2. Quanto você roda por mês?</span>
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
                <span>5.000 km (trabalho / estrada)</span>
              </div>
            </div>

            {/* Slider Gas Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-semibold text-slate-200">3. Gasolina no Acre</span>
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
                  <span className="font-semibold text-slate-200">4. Consumo do carro atual</span>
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

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex items-center gap-3 text-xs text-slate-300">
              <Zap className="h-5 w-5 shrink-0 text-cyan-400" />
              <span>
                Estimativa considera custo médio de recarga residencial/uso híbrido para o{' '}
                <strong className="text-white">{targetCar.name}</strong> e compara com o gasto de
                combustível informado acima.
              </span>
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-5 rounded-3xl border border-cyan-400/30 bg-gradient-to-b from-[#0E1B30] to-[#08101D] p-6 sm:p-7 flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <TrendingDown className="h-4 w-4" />
                  Economia Estimada
                </span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-extrabold text-emerald-300 border border-emerald-400/30">
                  -{calc.pctSaved}% de gasto
                </span>
              </div>

              <div>
                <p className="text-xs text-slate-300">Você economiza por mês:</p>
                <p className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                  {formatBRL(calc.monthlySavings)}
                  <span className="text-base font-medium text-slate-400">/mês</span>
                </p>
              </div>

              {/* Comparison Bars */}
              <div className="space-y-3 rounded-2xl bg-[#070B12]/70 p-4 border border-white/10">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="inline-flex items-center gap-1 text-rose-300 font-semibold">
                      <Fuel className="h-3.5 w-3.5" /> Carro a combustão atual
                    </span>
                    <span className="font-bold text-white">{formatBRL(calc.monthlyGasCost)}/mês</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="inline-flex items-center gap-1 text-cyan-300 font-semibold">
                      <Zap className="h-3.5 w-3.5" /> {targetCar.name}
                    </span>
                    <span className="font-bold text-cyan-300">
                      {formatBRL(calc.monthlyBydCost)}/mês
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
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
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <p className="text-[11px] text-slate-400">Economia em 1 ano</p>
                  <p className="font-display text-xl font-extrabold text-emerald-300 mt-0.5">
                    {formatBRL(calc.annualSavings)}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <p className="text-[11px] text-slate-400">Economia em 5 anos</p>
                  <p className="font-display text-xl font-extrabold text-cyan-300 mt-0.5">
                    {formatBRL(calc.fiveYearSavings)}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={simulatorWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleWhatsAppLeadClick({
                  carName: targetCar.name,
                  estimatedValue: Math.round(calc.annualSavings),
                  ctaLocation: 'economy_calculator_whatsapp',
                  intent: 'economy_simulation',
                })
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-4 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-[#2be06f]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              Enviar essa simulação pro Rangel
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

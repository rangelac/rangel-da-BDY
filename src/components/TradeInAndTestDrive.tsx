import { useState, type FormEvent } from 'react';
import { CalendarCheck, MessageCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { BYD_CARS } from '../data/cars';
import { ACRE_MUNICIPALITIES } from '../data/acreMunicipalities';
import { openWhatsAppLead } from '../lib/whatsapp';

const BUYER_PROFILES = [
  'Pessoa Física (CPF)',
  'CNPJ / Empresa',
  'Produtor Rural (Agro AC)',
  'PCD (Isenção)',
  'Motorista de App / Táxi',
];

const TEST_DRIVE_PERIODS = [
  'Manhã (08h00 às 12h00)',
  'Tarde (13h30 às 17h30)',
  'Sábado de manhã (08h00 às 11h30)',
];

interface TradeInAndTestDriveProps {
  initialCarName?: string;
}

export function TradeInAndTestDrive({ initialCarName }: TradeInAndTestDriveProps) {
  // Proposal / Trade-in form state
  const [name, setName] = useState('');
  const [city, setCity] = useState('Rio Branco');
  const [desiredCar, setDesiredCar] = useState(initialCarName || 'BYD Dolphin Mini');
  const [profile, setProfile] = useState(BUYER_PROFILES[0]);
  const [tradeInCar, setTradeInCar] = useState('');
  const [downPayment, setDownPayment] = useState('');

  // Test-drive form state
  const [tdName, setTdName] = useState('');
  const [tdCar, setTdCar] = useState(initialCarName || 'BYD Dolphin Mini');
  const [tdPeriod, setTdPeriod] = useState(TEST_DRIVE_PERIODS[0]);
  const [tdDate, setTdDate] = useState('');

  const handleProposalSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Olá Rangel! Quero uma proposta personalizada pelo seu site:`,
      `• Nome: ${name.trim() || 'Não informado'}`,
      `• Município (AC): ${city}`,
      `• Modelo BYD de interesse: ${desiredCar}`,
      `• Modalidade: ${profile}`,
    ];
    if (tradeInCar.trim()) lines.push(`• Carro na troca: ${tradeInCar.trim()}`);
    if (downPayment.trim()) lines.push(`• Entrada aproximada: ${downPayment.trim()}`);
    lines.push(`Aguardo seu retorno!`);

    openWhatsAppLead(lines.join('\n'), {
      carName: desiredCar,
      city,
      ctaLocation: 'trade_in_proposal_form',
      intent: profile,
    });
  };

  const handleTestDriveSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Olá Rangel! Quero agendar um *Test-Drive* na Raviera BYD Rio Branco:`,
      `• Nome: ${tdName.trim() || 'Não informado'}`,
      `• Modelo para dirigir: ${tdCar}`,
      `• Período preferido: ${tdPeriod}`,
    ];
    if (tdDate.trim()) lines.push(`• Dia sugerido: ${tdDate.trim()}`);

    openWhatsAppLead(lines.join('\n'), {
      carName: tdCar,
      city: 'Rio Branco',
      ctaLocation: 'test_drive_form',
      intent: 'test_drive',
    });
  };

  return (
    <section id="atendimento" className="bg-[#F8FAFC] py-16 sm:py-20 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            ATENDIMENTO DIRETO COM O RANGEL DA BYD
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Peça sua proposta ou agende seu Test-Drive em segundos
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Preencha os campos rápidos abaixo e seu pedido já chega organizado direto no WhatsApp
            do Rangel <strong>(68) 99988-8883</strong>.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form 1: Trade-In / Financing / Direct Sales */}
          <form
            onSubmit={handleProposalSubmit}
            className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 border border-cyan-200">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  Avaliar Usado na Troca / Simular Proposta
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Pessoa Física, CNPJ, Produtor Rural, PCD ou Motorista de App.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Seu nome</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: João Carlos"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Seu município no Acre
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-cyan-600 focus:outline-none"
                >
                  {ACRE_MUNICIPALITIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} – AC
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Qual BYD você quer cotar?
                </label>
                <select
                  value={desiredCar}
                  onChange={(e) => setDesiredCar(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-cyan-600 focus:outline-none"
                >
                  {BYD_CARS.map((car) => (
                    <option key={car.id} value={car.name}>
                      {car.name} ({car.priceFormatted})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Perfil de compra
                </label>
                <select
                  value={profile}
                  onChange={(e) => setProfile(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                >
                  {BUYER_PROFILES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tem carro na troca? (opcional)
                </label>
                <input
                  type="text"
                  value={tradeInCar}
                  onChange={(e) => setTradeInCar(e.target.value)}
                  placeholder="Ex: Corolla 2021 XEi, 45 mil km"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Entrada aproximada (opcional)
                </label>
                <input
                  type="text"
                  value={downPayment}
                  onChange={(e) => setDownPayment(e.target.value)}
                  placeholder="Ex: R$ 40.000 ou à vista"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 text-sm sm:text-base font-extrabold text-slate-950 shadow-md transition hover:bg-[#2be06f] cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" />
              Enviar Proposta para o Rangel no WhatsApp
            </button>
          </form>

          {/* Form 2: Test-Drive Scheduler */}
          <form
            onSubmit={handleTestDriveSubmit}
            className="lg:col-span-5 rounded-3xl border border-slate-200 bg-[#070B12] p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between space-y-5"
          >
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Agendar Test-Drive em Rio Branco
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Sinta na prática o silêncio e a força do motor elétrico ou Super Híbrido BYD na
                    Raviera (BR-364).
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Seu nome</label>
                  <input
                    type="text"
                    required
                    value={tdName}
                    onChange={(e) => setTdName(e.target.value)}
                    placeholder="Como prefere ser chamado?"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Modelo para testar
                  </label>
                  <select
                    value={tdCar}
                    onChange={(e) => setTdCar(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0D1524] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-cyan-400 focus:outline-none"
                  >
                    {BYD_CARS.map((car) => (
                      <option key={car.id} value={car.name}>
                        {car.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Melhor horário
                  </label>
                  <select
                    value={tdPeriod}
                    onChange={(e) => setTdPeriod(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0D1524] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    {TEST_DRIVE_PERIODS.map((period) => (
                      <option key={period} value={period}>
                        {period}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Dia de preferência (opcional)
                  </label>
                  <input
                    type="text"
                    value={tdDate}
                    onChange={(e) => setTdDate(e.target.value)}
                    placeholder="Ex: Amanhã, sexta-feira ou este sábado"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00C6FF] to-[#0066FF] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 cursor-pointer"
            >
              <CalendarCheck className="h-5 w-5" />
              Confirmar Test-Drive com o Rangel
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

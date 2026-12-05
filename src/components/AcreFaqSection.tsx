import { useState } from 'react';
import {
  BadgePercent,
  BatteryCharging,
  ChevronDown,
  HelpCircle,
  MapPin,
  MessageCircle,
  RefreshCw,
  Route,
  ShieldCheck,
} from 'lucide-react';
import { SELLER } from '../config/seller';
import { buildWhatsAppUrl, handleWhatsAppLeadClick } from '../lib/whatsapp';

interface FaqItem {
  id: string;
  icon: typeof BatteryCharging;
  badge: string;
  question: string;
  answer: string;
  ctaLabel: string;
  whatsappMessage: string;
}

const ACRE_FAQS: FaqItem[] = [
  {
    id: 'carregamento-casa',
    icon: BatteryCharging,
    badge: 'Recarga em Casa',
    question: 'Como carrego um BYD em casa em Rio Branco ou no interior do Acre?',
    answer:
      'É simples como carregar um celular: você pode ligar o carro em uma tomada residencial 220V (com aterramento) usando o carregador portátil ou instalar um Wallbox na sua garagem para recarga ainda mais rápida enquanto dorme. Você acorda todo dia com o carro abastecido gastando centavos por km rodado.',
    ctaLabel: 'Tirar dúvida sobre carregador e tomada',
    whatsappMessage:
      'Olá Rangel! Tenho dúvida sobre carregamento em casa (tomada / Wallbox) aqui no Acre. Pode me orientar?',
  },
  {
    id: 'viagens-br364-br317',
    icon: Route,
    badge: 'BR-364 & BR-317',
    question: 'Consigo viajar pela BR-364 e BR-317 sem medo de ficar sem bateria?',
    answer:
      'Sim! Para quem pega estrada pelo Acre (Sena Madureira, Feijó, Tarauacá, Cruzeiro do Sul, Xapuri, Brasiléia ou Porto Velho), a linha Super Híbrida DM-i / Flex (King, Atto 2, Song Pro, Song Plus, Shark e Atto 8) combina motor elétrico com tanque de combustível, entregando entre 840 km e 1.200 km de autonomia sem depender de eletroposto no caminho.',
    ctaLabel: 'Ver melhor BYD para viajar no Acre',
    whatsappMessage:
      'Olá Rangel! Viajo pelas rodovias do Acre (BR-364 / BR-317) e quero saber qual modelo BYD tem a melhor autonomia para o meu uso.',
  },
  {
    id: 'bateria-garantia-revisoes',
    icon: ShieldCheck,
    badge: 'Garantia & Raviera',
    question: 'Como funciona a garantia da Bateria Blade e as revisões em Rio Branco?',
    answer:
      'Todos os modelos contam com a patenteada Bateria Blade (LFP), referência mundial em segurança térmica e durabilidade, com garantia de 8 anos. Além disso, carros elétricos têm muito menos peças sujeitas a desgaste (sem correia dentada, velas ou troca de óleo nos 100% elétricos) e você conta com pós-venda e oficina oficial na Raviera BYD Rio Branco (BR-364, 4260).',
    ctaLabel: 'Falar sobre garantia e revisões',
    whatsappMessage:
      'Olá Rangel! Quero saber mais detalhes sobre a garantia da Bateria Blade e os custos de revisão na Raviera BYD Rio Branco.',
  },
  {
    id: 'descontos-cnpj-agro-pcd-app',
    icon: BadgePercent,
    badge: 'Venda Direta',
    question: 'Existe condição especial para CNPJ, Produtor Rural, PCD ou Motorista de App?',
    answer:
      'Sim! Atendemos modalidades de venda direta e condições diferenciadas para empresas (CNPJ), produtores rurais do Acre (especialmente na picape BYD Shark 4x4 e SUVs), público PCD e motoristas de aplicativo/táxi (onde a economia mensal de gasolina aumenta muito o lucro líquido no fim do mês).',
    ctaLabel: 'Consultar minha categoria (CNPJ / Agro / PCD / App)',
    whatsappMessage:
      'Olá Rangel! Quero consultar condições especiais para minha categoria (CNPJ / Produtor Rural / PCD / Aplicativo) na Raviera BYD.',
  },
  {
    id: 'atendimento-interior-acre',
    icon: MapPin,
    badge: '22 Municípios do AC',
    question: 'Moro no interior do Acre — consigo aprovar e comprar sem ir várias vezes a Rio Branco?',
    answer:
      'Com certeza! Atendo clientes dos 22 municípios do Acre (do Alto Acre ao Vale do Juruá). Fazemos a simulação, análise de crédito e avaliação prévia do seu carro usado 100% pelo WhatsApp e vídeo. Assim você só vem à concessionária na retirada do seu BYD 0km ou combinamos a melhor logística de entrega.',
    ctaLabel: 'Iniciar atendimento para minha cidade no AC',
    whatsappMessage:
      'Olá Rangel! Moro no interior do Acre e quero saber como funciona a aprovação e entrega para o meu município.',
  },
  {
    id: 'usado-na-troca',
    icon: RefreshCw,
    badge: 'Troca Facilitada',
    question: 'Posso dar meu carro usado na troca, mesmo se ainda estiver financiado?',
    answer:
      'Sim! Aceitamos seu seminovo de qualquer marca na troca com avaliação justa na Raviera BYD. Mesmo se o veículo atual ainda tiver parcelas em aberto, analisamos a quitação e usamos o saldo positivo como entrada no seu BYD 0km.',
    ctaLabel: 'Avaliar meu carro na troca agora',
    whatsappMessage:
      'Olá Rangel! Quero avaliar meu carro usado para dar na troca em um BYD 0km na Raviera Rio Branco.',
  },
];

export function AcreFaqSection() {
  const [openId, setOpenId] = useState<string>(ACRE_FAQS[0].id);

  const generalQuestionHref = buildWhatsAppUrl(
    'Olá Rangel! Estava lendo as dúvidas no seu site e gostaria de tirar uma dúvida direto com você.'
  );

  return (
    <section id="duvidas" className="bg-[#F8FAFC] py-16 sm:py-20 text-slate-900 border-t border-slate-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200">
            <HelpCircle className="h-3.5 w-3.5 text-cyan-600" />
            DÚVIDAS FREQUENTES NO ACRE
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Tudo o que você precisa saber antes de fechar seu BYD
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Respostas diretas sobre recarga, estradas do Acre, garantia, venda direta e troca com
            o {SELLER.brandName}.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {ACRE_FAQS.map((item) => {
            const Icon = item.icon;
            const isOpen = openId === item.id;
            const href = buildWhatsAppUrl(item.whatsappMessage);

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? 'border-cyan-500/70 shadow-md shadow-cyan-900/5'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                        isOpen
                          ? 'bg-cyan-600 text-white border-cyan-600'
                          : 'bg-slate-50 text-cyan-700 border-slate-200'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                        {item.badge}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                        {item.question}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-cyan-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:pl-[4.625rem] space-y-3.5">
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                      {item.answer}
                    </p>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        handleWhatsAppLeadClick({
                          ctaLocation: `faq_${item.id}`,
                          intent: item.badge,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-[#2be06f]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{item.ctaLabel}</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-[#070B12] p-6 text-white shadow-xl">
          <div>
            <p className="font-display text-lg font-extrabold">
              Ficou com alguma dúvida específica sobre o seu dia a dia no Acre?
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Me chama no WhatsApp ({SELLER.whatsappDisplay}) que eu te respondo na hora com total
              transparência.
            </p>
          </div>
          <a
            href={generalQuestionHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              handleWhatsAppLeadClick({
                ctaLocation: 'faq_bottom_banner',
                intent: 'faq_general',
              })
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:bg-[#2be06f]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Perguntar ao Rangel no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export type AcreRegionId =
  | 'baixo-acre'
  | 'alto-acre'
  | 'purus'
  | 'tarauaca-envira'
  | 'jurua';

export interface AcreMunicipality {
  id: string;
  name: string;
  regionId: AcreRegionId;
  regionName: string;
  lat: number;
  lon: number;
  isCapital?: boolean;
  routeNote: string;
  distanceFromCapital: string;
  highlights: string;
}

export const ACRE_REGIONS: Record<
  AcreRegionId,
  {
    id: AcreRegionId;
    name: string;
    color: string;
    badgeBg: string;
    description: string;
  }
> = {
  'baixo-acre': {
    id: 'baixo-acre',
    name: 'Baixo Acre',
    color: '#00C6FF',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    description: 'Capital Rio Branco e entorno — showroom Raviera BYD na BR-364.',
  },
  'alto-acre': {
    id: 'alto-acre',
    name: 'Alto Acre',
    color: '#34D399',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    description: 'Eixo da BR-317 e tríplice fronteira (Brasil, Bolívia e Peru).',
  },
  purus: {
    id: 'purus',
    name: 'Vale do Purus',
    color: '#FBBF24',
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    description: 'Região central do Acre pela BR-364 e calha do Rio Purus.',
  },
  'tarauaca-envira': {
    id: 'tarauaca-envira',
    name: 'Tarauacá-Envira',
    color: '#A78BFA',
    badgeBg: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    description: 'Coração rodoviário da BR-364 rumo ao oeste acreano.',
  },
  jurua: {
    id: 'jurua',
    name: 'Vale do Juruá',
    color: '#FB7185',
    badgeBg: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    description: 'Extremo oeste — atendimento digital VIP com entrega combinada.',
  },
};

export const ACRE_MUNICIPALITIES: AcreMunicipality[] = [
  // Baixo Acre (6)
  {
    id: 'rio-branco',
    name: 'Rio Branco',
    regionId: 'baixo-acre',
    regionName: 'Baixo Acre',
    lat: -9.9749,
    lon: -67.8243,
    isCapital: true,
    routeNote: 'Sede da Raviera BYD • BR-364, 4260 (Santa Inês)',
    distanceFromCapital: 'Concessionária local',
    highlights: 'Test-drive imediato, avaliação presencial de usado e pronta entrega sob consulta.',
  },
  {
    id: 'senador-guiomard',
    name: 'Senador Guiomard',
    regionId: 'baixo-acre',
    regionName: 'Baixo Acre',
    lat: -10.1497,
    lon: -67.7362,
    routeNote: 'Acesso rápido pela BR-317 / BR-364',
    distanceFromCapital: '24 km de Rio Branco',
    highlights: 'Atendimento no mesmo dia na Raviera ou pré-aprovação via WhatsApp.',
  },
  {
    id: 'bujari',
    name: 'Bujari',
    regionId: 'baixo-acre',
    regionName: 'Baixo Acre',
    lat: -9.8306,
    lon: -67.9522,
    routeNote: 'Eixo da BR-364 sentido oeste',
    distanceFromCapital: '28 km de Rio Branco',
    highlights: 'Condições especiais para produtores rurais, CNPJ e pessoa física.',
  },
  {
    id: 'porto-acre',
    name: 'Porto Acre',
    regionId: 'baixo-acre',
    regionName: 'Baixo Acre',
    lat: -9.5883,
    lon: -67.5325,
    routeNote: 'Rodovia AC-010',
    distanceFromCapital: '56 km de Rio Branco',
    highlights: 'Avaliação do seminovo por vídeo/foto e aprovação facilitada.',
  },
  {
    id: 'placido-de-castro',
    name: 'Plácido de Castro',
    regionId: 'baixo-acre',
    regionName: 'Baixo Acre',
    lat: -10.2756,
    lon: -67.1506,
    routeNote: 'Rodovia AC-040',
    distanceFromCapital: '98 km de Rio Branco',
    highlights: 'Atendimento online completo com retirada programada na Raviera BYD.',
  },
  {
    id: 'acrelandia',
    name: 'Acrelândia',
    regionId: 'baixo-acre',
    regionName: 'Baixo Acre',
    lat: -10.0758,
    lon: -67.0531,
    routeNote: 'BR-364 (divisa com Rondônia)',
    distanceFromCapital: '115 km de Rio Branco',
    highlights: 'Ideal para híbridos DM-i (mais de 1.000 km de autonomia) e picape Shark 4x4.',
  },

  // Alto Acre (5)
  {
    id: 'capixaba',
    name: 'Capixaba',
    regionId: 'alto-acre',
    regionName: 'Alto Acre',
    lat: -10.5731,
    lon: -67.6758,
    routeNote: 'Rodovia BR-317',
    distanceFromCapital: '76 km de Rio Branco',
    highlights: 'Aprovação de financiamento à distância e suporte para produtor rural.',
  },
  {
    id: 'xapuri',
    name: 'Xapuri',
    regionId: 'alto-acre',
    regionName: 'Alto Acre',
    lat: -10.6517,
    lon: -68.5044,
    routeNote: 'Rodovia BR-317',
    distanceFromCapital: '188 km de Rio Branco',
    highlights: 'Economia real de combustível na BR-317 com os super híbridos DM-i.',
  },
  {
    id: 'epitaciolandia',
    name: 'Epitaciolândia',
    regionId: 'alto-acre',
    regionName: 'Alto Acre',
    lat: -11.0289,
    lon: -68.7414,
    routeNote: 'Rodovia BR-317 (fronteira)',
    distanceFromCapital: '230 km de Rio Branco',
    highlights: 'Venda direta para empresários, CNPJ e produtores da fronteira.',
  },
  {
    id: 'brasileia',
    name: 'Brasiléia',
    regionId: 'alto-acre',
    regionName: 'Alto Acre',
    lat: -11.0061,
    lon: -68.7481,
    routeNote: 'Rodovia BR-317 (fronteira)',
    distanceFromCapital: '232 km de Rio Branco',
    highlights: 'Simulação e avaliação do usado 100% pelo WhatsApp antes de vir a Rio Branco.',
  },
  {
    id: 'assis-brasil',
    name: 'Assis Brasil',
    regionId: 'alto-acre',
    regionName: 'Alto Acre',
    lat: -10.9411,
    lon: -69.5669,
    routeNote: 'Extremo sul da BR-317 (tríplice fronteira)',
    distanceFromCapital: '342 km de Rio Branco',
    highlights: 'Processo digital completo e planejamento de entrega combinada.',
  },

  // Purus (3)
  {
    id: 'sena-madureira',
    name: 'Sena Madureira',
    regionId: 'purus',
    regionName: 'Vale do Purus',
    lat: -9.0667,
    lon: -68.6569,
    routeNote: 'Rodovia BR-364',
    distanceFromCapital: '145 km de Rio Branco',
    highlights: 'Atendimento ágil via WhatsApp e test-drive agendado em Rio Branco.',
  },
  {
    id: 'manoel-urbano',
    name: 'Manoel Urbano',
    regionId: 'purus',
    regionName: 'Vale do Purus',
    lat: -8.8389,
    lon: -69.2597,
    routeNote: 'Rodovia BR-364',
    distanceFromCapital: '240 km de Rio Branco',
    highlights: 'Consultoria completa para escolha entre 100% elétrico ou Super Híbrido DM-i.',
  },
  {
    id: 'santa-rosa-do-purus',
    name: 'Santa Rosa do Purus',
    regionId: 'purus',
    regionName: 'Vale do Purus',
    lat: -9.4331,
    lon: -70.4931,
    routeNote: 'Acesso fluvial / aéreo pelo Vale do Purus',
    distanceFromCapital: 'Atendimento digital VIP',
    highlights: 'Documentação, aprovação bancária e logística combinadas à distância.',
  },

  // Tarauacá-Envira (3)
  {
    id: 'feijo',
    name: 'Feijó',
    regionId: 'tarauaca-envira',
    regionName: 'Tarauacá-Envira',
    lat: -8.1642,
    lon: -70.3536,
    routeNote: 'Rodovia BR-364',
    distanceFromCapital: '366 km de Rio Branco',
    highlights: 'Autonomia de até 1.200 km nos híbridos BYD ideal para viagens na BR-364.',
  },
  {
    id: 'tarauaca',
    name: 'Tarauacá',
    regionId: 'tarauaca-envira',
    regionName: 'Tarauacá-Envira',
    lat: -8.1614,
    lon: -70.7656,
    routeNote: 'Rodovia BR-364',
    distanceFromCapital: '405 km de Rio Branco',
    highlights: 'Faturamento direto, CNPJ e atendimento VIP via vídeo chamada.',
  },
  {
    id: 'jordao',
    name: 'Jordão',
    regionId: 'tarauaca-envira',
    regionName: 'Tarauacá-Envira',
    lat: -9.1908,
    lon: -71.9469,
    routeNote: 'Acesso fluvial / aéreo regional',
    distanceFromCapital: 'Atendimento digital VIP',
    highlights: 'Consultoria personalizada e entrega planejada para você ou sua empresa.',
  },

  // Juruá (5)
  {
    id: 'cruzeiro-do-sul',
    name: 'Cruzeiro do Sul',
    regionId: 'jurua',
    regionName: 'Vale do Juruá',
    lat: -7.6276,
    lon: -72.6776,
    routeNote: 'Polo do Juruá • BR-364 / Aéreo',
    distanceFromCapital: '635 km de Rio Branco',
    highlights: 'Atendimento dedicado ao Vale do Juruá: aprovação, venda direta e frete combinado.',
  },
  {
    id: 'rodrigues-alves',
    name: 'Rodrigues Alves',
    regionId: 'jurua',
    regionName: 'Vale do Juruá',
    lat: -7.7419,
    lon: -72.6472,
    routeNote: 'Polo do Juruá (ao lado de Cruzeiro do Sul)',
    distanceFromCapital: '645 km de Rio Branco',
    highlights: 'Cotação rápida de Dolphin Mini, Song Pro/Plus e Shark 4x4 para o Juruá.',
  },
  {
    id: 'mancio-lima',
    name: 'Mâncio Lima',
    regionId: 'jurua',
    regionName: 'Vale do Juruá',
    lat: -7.6142,
    lon: -72.8958,
    routeNote: 'Extremo oeste do Brasil • Vale do Juruá',
    distanceFromCapital: '675 km de Rio Branco',
    highlights: 'Do extremo oeste a Rio Branco: fechamento 100% seguro com o Rangel.',
  },
  {
    id: 'porto-walter',
    name: 'Porto Walter',
    regionId: 'jurua',
    regionName: 'Vale do Juruá',
    lat: -8.2686,
    lon: -72.7439,
    routeNote: 'Calha do Rio Juruá',
    distanceFromCapital: 'Atendimento digital VIP',
    highlights: 'Suporte total na documentação e entrega coordenada via Cruzeiro do Sul / Rio Branco.',
  },
  {
    id: 'marechal-thaumaturgo',
    name: 'Marechal Thaumaturgo',
    regionId: 'jurua',
    regionName: 'Vale do Juruá',
    lat: -8.9411,
    lon: -72.7917,
    routeNote: 'Alto Juruá',
    distanceFromCapital: 'Atendimento digital VIP',
    highlights: 'Atendimento direto no WhatsApp com envio de propostas e condições especiais.',
  },
];

// Geographic bounding box for Acre SVG projection (viewBox 800 x 460)
const LON_MIN = -74.05;
const LON_MAX = -66.55;
const LAT_MAX = -7.05;
const LAT_MIN = -11.25;

export function projectAcreCoords(lat: number, lon: number): { x: number; y: number } {
  const padX = 48;
  const padY = 34;
  const width = 800 - padX * 2;
  const height = 460 - padY * 2;
  const x = padX + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * width;
  const y = padY + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * height;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

// Accurate simplified geographic border of Acre state projected with projectAcreCoords
export const ACRE_BORDER_COORDS: [number, number][] = [
  [-7.12, -73.79],
  [-7.35, -73.12],
  [-7.42, -72.45],
  [-7.82, -71.55],
  [-8.02, -70.65],
  [-8.25, -69.92],
  [-8.65, -69.02],
  [-8.95, -68.18],
  [-9.38, -67.35],
  [-9.78, -66.62],
  [-10.22, -66.85],
  [-10.42, -67.18],
  [-10.75, -67.55],
  [-11.08, -68.62],
  [-11.05, -69.56],
  [-10.65, -69.98],
  [-10.12, -70.48],
  [-9.68, -70.68],
  [-9.42, -71.38],
  [-9.36, -72.28],
  [-8.96, -72.88],
  [-8.32, -73.35],
  [-7.68, -73.76],
];

export const BR_364_COORDS: [number, number][] = [
  [-10.0758, -67.0531], // Acrelândia
  [-9.9749, -67.8243],  // Rio Branco
  [-9.8306, -67.9522],  // Bujari
  [-9.0667, -68.6569],  // Sena Madureira
  [-8.8389, -69.2597],  // Manoel Urbano
  [-8.1642, -70.3536],  // Feijó
  [-8.1614, -70.7656],  // Tarauacá
  [-7.6276, -72.6776],  // Cruzeiro do Sul
  [-7.6142, -72.8958],  // Mâncio Lima
];

export const BR_317_COORDS: [number, number][] = [
  [-9.9749, -67.8243],  // Rio Branco
  [-10.1497, -67.7362], // Senador Guiomard
  [-10.5731, -67.6758], // Capixaba
  [-10.6517, -68.5044], // Xapuri
  [-11.0061, -68.7481], // Brasiléia
  [-11.0289, -68.7414], // Epitaciolândia
  [-10.9411, -69.5669], // Assis Brasil
];

export type PowertrainType = 'EV' | 'DM-i';
export type BodyStyleType = 'Hatch' | 'SUV' | 'Sedã' | 'Picape';

export interface CarVersion {
  name: string;
  priceFormatted: string;
  highlight: string;
}

export interface CarColor {
  name: string;
  hex: string;
  image: string;
}

export interface BydCarModel {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  powertrain: PowertrainType;
  powertrainLabel: string;
  bodyStyle: BodyStyleType;
  seats: number;
  featuredHero?: boolean;
  badge?: string;
  startingPrice: number;
  priceFormatted: string;
  image: string;
  specs: {
    power: string;
    torque: string;
    zeroToHundred: string;
    battery: string;
    electricRange: string;
    combinedRange?: string;
    charging: string;
    drive: string;
  };
  versions: CarVersion[];
  colors: CarColor[];
  highlights: string[];
  acrePitch: string;
  /** Custo médio estimado por km (R$/km) considerando energia residencial no Acre ou uso híbrido eficiente */
  energyCostPerKm: number;
}

export const BYD_CARS: BydCarModel[] = [
  {
    id: 'dolphin-mini',
    slug: 'dolphin-mini',
    name: 'BYD Dolphin Mini',
    tagline: 'O elétrico urbano nº 1 do Brasil — ágil, econômico e tecnológico.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico',
    bodyStyle: 'Hatch',
    seats: 5,
    featuredHero: true,
    badge: 'Mais Vendido',
    startingPrice: 119990,
    priceFormatted: 'R$ 119.990',
    image: '/cars/dolphin-mini.png',
    specs: {
      power: '75 cv',
      torque: '135 Nm',
      zeroToHundred: '14,9 s',
      battery: 'Blade 38 kWh (LFP)',
      electricRange: '280 km (Inmetro)',
      charging: 'DC até 40 kW (30-80% em ~30 min)',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'Dolphin Mini 4 Lugares',
        priceFormatted: 'A partir de R$ 119.990',
        highlight: 'Multimídia giratória 10,1", 6 airbags, carregador por indução',
      },
      {
        name: 'Dolphin Mini 5 Lugares',
        priceFormatted: 'A partir de R$ 122.800',
        highlight: 'Homologado para 5 ocupantes e câmera 360°',
      },
    ],
    colors: [
      {
        name: 'Verde Sprout',
        hex: '#C7D96F',
        image: '/cars/colors/dolphin-mini/sprout-green.jpg',
      },
      {
        name: 'Branco Apricity',
        hex: '#F3F4F6',
        image: '/cars/colors/dolphin-mini/apricity-white.jpg',
      },
      {
        name: 'Azul Glacial',
        hex: '#93C5FD',
        image: '/cars/colors/dolphin-mini/glacier-blue.jpg',
      },
      {
        name: 'Preto Obsidian',
        hex: '#181C22',
        image: '/cars/colors/dolphin-mini/obsidian-black.jpg',
      },
    ],
    highlights: [
      'Economia de até 80% frente à gasolina em Rio Branco',
      'Tela multimídia giratória de 10,1" com Apple CarPlay / Android Auto',
      'Bateria Blade ultrasegura com garantia de 8 anos',
    ],
    acrePitch:
      'Ideal para rodar todos os dias em Rio Branco ou nos polos do interior pagando centavos por km rodado e quase zero manutenção.',
    energyCostPerKm: 0.14,
  },
  {
    id: 'dolphin',
    slug: 'dolphin',
    name: 'BYD Dolphin',
    tagline: 'Espaço interno surpreendente, design Ocean e versões GS e Plus.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico',
    bodyStyle: 'Hatch',
    seats: 5,
    badge: 'Sucesso Urbano',
    startingPrice: 149990,
    priceFormatted: 'R$ 149.990',
    image: '/cars/dolphin.png',
    specs: {
      power: '95 cv (GS) a 204 cv (Plus)',
      torque: '180 Nm a 310 Nm',
      zeroToHundred: '7,0 s (Plus) / 10,9 s (GS)',
      battery: 'Blade 44,9 kWh a 60,48 kWh',
      electricRange: '291 km a 330 km (Inmetro)',
      charging: 'DC até 88 kW (Plus)',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'Dolphin GS',
        priceFormatted: 'A partir de R$ 149.990',
        highlight: 'Equilíbrio perfeito para família e uso urbano',
      },
      {
        name: 'Dolphin Plus',
        priceFormatted: 'A partir de R$ 184.800',
        highlight: '204 cv, teto panorâmico, pacote ADAS completo e 330 km Inmetro',
      },
    ],
    colors: [
      {
        name: 'Cinza Dolphin',
        hex: '#8E98A6',
        image: '/cars/colors/dolphin/dolphin-grey.jpg',
      },
      {
        name: 'Branco Sand',
        hex: '#EDEAE0',
        image: '/cars/colors/dolphin/sand-white.jpg',
      },
      {
        name: 'Preto Delan',
        hex: '#16191F',
        image: '/cars/colors/dolphin/delan-black.jpg',
      },
      {
        name: 'Azul Surfing (Plus)',
        hex: '#2563EB',
        image: '/cars/colors/dolphin/surfing-blue-dolphin-grey.jpg',
      },
      {
        name: 'Rosa Afterglow (Plus)',
        hex: '#E8A8B3',
        image: '/cars/colors/dolphin/afterglow-pink-dolphin-grey.jpg',
      },
      {
        name: 'Azul Atlântida (SE)',
        hex: '#2B5B8A',
        image: '/cars/colors/dolphin/azul-atlantida.webp',
      },
    ],
    highlights: [
      'Entre-eixos de 2,70 m com amplo espaço para pernas',
      'Função V2L (alimenta equipamentos externos direto do carro)',
      '5 estrelas em segurança no Euro NCAP',
    ],
    acrePitch:
      'Perfeito para famílias de Rio Branco e motoristas exigentes que querem espaço de sedã médio com custo mínimo de energia.',
    energyCostPerKm: 0.15,
  },
  {
    id: 'yuan-pro',
    slug: 'yuan-pro',
    name: 'BYD Yuan Pro',
    tagline: 'SUV compacto 100% elétrico com altura do solo e estilo urbano.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico',
    bodyStyle: 'SUV',
    seats: 5,
    badge: 'SUV Elétrico',
    startingPrice: 182800,
    priceFormatted: 'R$ 182.800',
    image: '/cars/yuan-pro.webp',
    specs: {
      power: '177 cv',
      torque: '290 Nm',
      zeroToHundred: '7,9 s',
      battery: 'Blade 45,1 kWh (CTB)',
      electricRange: '250 km (Inmetro) / 380 km (NEDC)',
      charging: 'DC até 65 kW',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'Yuan Pro GL',
        priceFormatted: 'A partir de R$ 182.800',
        highlight: 'SUV 100% elétrico com tela 12,8", bancos elétricos e chave NFC',
      },
    ],
    colors: [
      {
        name: 'Azul Malachite',
        hex: '#0B4F6C',
        image: '/cars/colors/yuan-pro/malachite-darkcyan.jpg',
      },
      {
        name: 'Branco Skiing',
        hex: '#F1F3F5',
        image: '/cars/colors/yuan-pro/skiing-white.jpg',
      },
      {
        name: 'Cinza Time',
        hex: '#6E7781',
        image: '/cars/colors/yuan-pro/time-grey.jpg',
      },
      {
        name: 'Verde Milky Gray',
        hex: '#849B8E',
        image: '/cars/colors/yuan-pro/milky-gray-green.jpg',
      },
      {
        name: 'Preto Obsidian',
        hex: '#14171D',
        image: '/cars/colors/yuan-pro/obsidian-black.jpg',
      },
    ],
    highlights: [
      'Estrutura Cell-to-Body (CTB) para máxima rigidez e conforto',
      'Altura elevada ideal para lombadas e ruas do Acre',
      'Cabine refinada com carregador sem fio e tela 12,8"',
    ],
    acrePitch:
      'A porta de entrada para os SUVs 100% elétricos da BYD — robusto para o dia a dia no Acre com posição de dirigir elevada.',
    energyCostPerKm: 0.16,
  },
  {
    id: 'yuan-plus',
    slug: 'yuan-plus',
    name: 'BYD Yuan Plus',
    tagline: 'SUV médio 100% elétrico com teto panorâmico e 204 cv.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico',
    bodyStyle: 'SUV',
    seats: 5,
    startingPrice: 235990,
    priceFormatted: 'R$ 235.990',
    image: '/cars/yuan-plus.png',
    specs: {
      power: '204 cv',
      torque: '310 Nm',
      zeroToHundred: '7,3 s',
      battery: 'Blade 60,48 kWh',
      electricRange: '294 km (Inmetro) / 458 km (NEDC)',
      charging: 'DC até 80 kW',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'Yuan Plus EV',
        priceFormatted: 'A partir de R$ 235.990',
        highlight: 'Teto solar panorâmico, ADAS nível 2 e porta-malas elétrico',
      },
    ],
    colors: [
      {
        name: 'Preto Obsidian',
        hex: '#14171D',
        image: '/cars/colors/yuan-plus/obsidian-black.webp',
      },
      {
        name: 'Cinza Time',
        hex: '#6C757D',
        image: '/cars/colors/yuan-plus/time-grey.webp',
      },
      {
        name: 'Branco Skiing',
        hex: '#F5F7FA',
        image: '/cars/colors/yuan-plus/skiing-white.webp',
      },
    ],
    highlights: [
      'Teto solar panorâmico com abertura elétrica',
      'Pacote completo de assistência à condução (ADAS)',
      'Interior exclusivo inspirado na música e esportes',
    ],
    acrePitch:
      'Para quem busca um SUV elétrico sofisticado, silencioso e com acabamento premium na Raviera BYD Rio Branco.',
    energyCostPerKm: 0.17,
  },
  {
    id: 'seal',
    slug: 'seal',
    name: 'BYD Seal',
    tagline: 'Sedã esportivo elétrico de 531 cv — 0 a 100 km/h em 3,8 segundos.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico AWD',
    bodyStyle: 'Sedã',
    seats: 5,
    featuredHero: true,
    badge: '0–100 em 3,8s',
    startingPrice: 299800,
    priceFormatted: 'R$ 299.800',
    image: '/cars/seal.png',
    specs: {
      power: '531 cv',
      torque: '670 Nm',
      zeroToHundred: '3,8 s',
      battery: 'Blade 82,5 kWh (CTB)',
      electricRange: '372 km (Inmetro) / 520 km (WLTP)',
      charging: 'DC ultrarrápido até 150 kW',
      drive: 'Integral (AWD)',
    },
    versions: [
      {
        name: 'BYD Seal AWD',
        priceFormatted: 'A partir de R$ 299.800',
        highlight: '531 cv, tração integral, som Dynaudio e teto panorâmico',
      },
    ],
    colors: [
      {
        name: 'Cinza Atlantis',
        hex: '#5E7F9B',
        image: '/cars/colors/seal/atlantis-grey.jpg',
      },
      {
        name: 'Preto Cosmos',
        hex: '#15181E',
        image: '/cars/colors/seal/cosmos-black.jpg',
      },
      {
        name: 'Branco Bright',
        hex: '#F4F5F7',
        image: '/cars/colors/seal/bright-white.jpg',
      },
      {
        name: 'Azul Glacial',
        hex: '#89AFCB',
        image: '/cars/colors/seal/glacier-blue.jpg',
      },
      {
        name: 'Verde Courtyard',
        hex: '#44635C',
        image: '/cars/colors/seal/courtyard-green.jpg',
      },
      {
        name: 'Cinza Rosemary',
        hex: '#717B85',
        image: '/cars/colors/seal/rosemary-grey.jpg',
      },
    ],
    highlights: [
      'Desempenho de superesportivo por menos da metade do preço',
      'Sistema de áudio premium Dynaudio com 12 alto-falantes',
      'Tecnologia Cell-to-Body (CTB) e Head-Up Display no para-brisa',
    ],
    acrePitch:
      'O carro que mais chama atenção nas ruas de Rio Branco — luxo, força bruta de 531 cv e zero gasolina.',
    energyCostPerKm: 0.19,
  },
  {
    id: 'sealion-7',
    slug: 'sealion-7',
    name: 'BYD Sealion 7',
    tagline: 'SUV cupê 100% elétrico de 531 cv com recarga ultrarrápida.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico AWD',
    bodyStyle: 'SUV',
    seats: 5,
    badge: 'Lançamento',
    startingPrice: 339990,
    priceFormatted: 'R$ 339.990',
    image: '/cars/sealion-7.webp',
    specs: {
      power: '531 cv',
      torque: '690 Nm',
      zeroToHundred: '4,5 s',
      battery: 'Blade 82,5 kWh',
      electricRange: '360 km (Inmetro)',
      charging: 'DC até 150 kW (10-80% em ~27 min)',
      drive: 'Integral (AWD iTAC)',
    },
    versions: [
      {
        name: 'Sealion 7 AWD',
        priceFormatted: 'A partir de R$ 339.990',
        highlight: 'SUV cupê esportivo com 531 cv, suspensão FSD e tela 15,6"',
      },
    ],
    colors: [
      {
        name: 'Preto Obsidian',
        hex: '#181B22',
        image: '/cars/colors/sealion-7/obsidian-black.jpg',
      },
      {
        name: 'Cinza Rosemary',
        hex: '#6D7787',
        image: '/cars/colors/sealion-7/rosemary-grey.jpg',
      },
      {
        name: 'Branco Bright',
        hex: '#F2F4F7',
        image: '/cars/colors/sealion-7/bright-white.jpg',
      },
    ],
    highlights: [
      'Aceleração de 0 a 100 km/h em apenas 4,5 segundos',
      'Tração integral inteligente iTAC com altíssima estabilidade',
      'Porta-malas amplo + porta-malas dianteiro (frunk)',
    ],
    acrePitch:
      'O novo SUV cupê elétrico de alta performance da BYD — une o espaço familiar de SUV ao desempenho do Seal.',
    energyCostPerKm: 0.2,
  },
  {
    id: 'tan',
    slug: 'tan',
    name: 'BYD Tan EV',
    tagline: 'SUV de luxo para 7 lugares 100% elétrico com 517 cv AWD.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico AWD',
    bodyStyle: 'SUV',
    seats: 7,
    badge: 'Luxo 7 Lugares',
    startingPrice: 536800,
    priceFormatted: 'R$ 536.800',
    image: '/cars/tan.png',
    specs: {
      power: '517 cv',
      torque: '700 Nm',
      zeroToHundred: '4,9 s',
      battery: 'Blade 108,8 kWh',
      electricRange: '430 km (Inmetro)',
      charging: 'DC até 170 kW',
      drive: 'Integral (AWD)',
    },
    versions: [
      {
        name: 'BYD Tan EV 7 Lugares',
        priceFormatted: 'A partir de R$ 536.800',
        highlight: 'Suspensão eletrônica DiSus-C, freios Brembo e 7 lugares reais',
      },
    ],
    colors: [
      {
        name: 'Cinza Mountain',
        hex: '#4A5260',
        image: '/cars/colors/tan/mountain-grey.jpg',
      },
      {
        name: 'Branco Snow',
        hex: '#F2F3F5',
        image: '/cars/colors/tan/snow-white.jpg',
      },
      {
        name: 'Preto Silver Sand',
        hex: '#14171D',
        image: '/cars/colors/tan/silver-sand-black.jpg',
      },
    ],
    highlights: [
      '7 lugares em couro Nappa com ventilação e massagem',
      'Freios esportivos Brembo e suspensão adaptativa DiSus-C',
      'Bateria gigante de 108,8 kWh com 430 km Inmetro',
    ],
    acrePitch:
      'O ápice do luxo 100% elétrico no Acre para famílias grandes e executivos que exigem conforto absoluto.',
    energyCostPerKm: 0.22,
  },
  {
    id: 'han',
    slug: 'han',
    name: 'BYD Han EV',
    tagline: 'Sedã executivo topo de linha com acabamento de primeira classe.',
    powertrain: 'EV',
    powertrainLabel: '100% Elétrico AWD',
    bodyStyle: 'Sedã',
    seats: 5,
    badge: 'Executivo Luxo',
    startingPrice: 559800,
    priceFormatted: 'R$ 559.800',
    image: '/cars/han.png',
    specs: {
      power: '517 cv',
      torque: '700 Nm',
      zeroToHundred: '3,9 s',
      battery: 'Blade 85,4 kWh',
      electricRange: '349 km (Inmetro)',
      charging: 'DC até 120 kW',
      drive: 'Integral (AWD)',
    },
    versions: [
      {
        name: 'BYD Han EV',
        priceFormatted: 'A partir de R$ 559.800',
        highlight: 'Couro Nappa, painel traseiro touch, som Dynaudio e 517 cv',
      },
    ],
    colors: [
      { name: 'Preto Space', hex: '#181B22', image: '/cars/han.png' },
      { name: 'Cinza Time', hex: '#757E8A', image: '/cars/han.png' },
      { name: 'Branco Skiing', hex: '#F3F4F6', image: '/cars/han.png' },
    ],
    highlights: [
      'Aceleração de 0 a 100 km/h em 3,9 segundos',
      'Conforto de limusine executiva nos bancos traseiros',
      'Acabamento em couro Nappa e madeira genuína',
    ],
    acrePitch:
      'Presença executiva incomparável em Rio Branco, com silêncio absoluto e força instantânea AWD.',
    energyCostPerKm: 0.21,
  },
  {
    id: 'king',
    slug: 'king',
    name: 'BYD King DM-i',
    tagline: 'Sedã Super Híbrido plug-in — até 1.200 km de autonomia combinada.',
    powertrain: 'DM-i',
    powertrainLabel: 'Super Híbrido DM-i',
    bodyStyle: 'Sedã',
    seats: 5,
    badge: 'Até 1.200 km',
    startingPrice: 149990,
    priceFormatted: 'R$ 149.990',
    image: '/cars/king.png',
    specs: {
      power: '209 cv (GL) a 235 cv (GS)',
      torque: '316 Nm a 325 Nm',
      zeroToHundred: '7,3 s (GS) / 7,9 s (GL)',
      battery: 'Blade 8,3 kWh (GL) / 18,3 kWh (GS)',
      electricRange: '55 km a 105 km (NEDC EV)',
      combinedRange: 'Até 1.200 km (NEDC)',
      charging: 'AC até 6,6 kW + motor gerador',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'King DM-i GL',
        priceFormatted: 'A partir de R$ 149.990',
        highlight: 'O sedã médio híbrido mais competitivo do Brasil',
      },
      {
        name: 'King DM-i GS',
        priceFormatted: 'A partir de R$ 175.800',
        highlight: '235 cv, bateria de 18,3 kWh e até 1.200 km de autonomia',
      },
    ],
    colors: [
      {
        name: 'Cinza Time',
        hex: '#7A828C',
        image: '/cars/colors/king/time-grey.jpg',
      },
      {
        name: 'Branco Snow',
        hex: '#F3F4F6',
        image: '/cars/colors/king/snow-white.jpg',
      },
      {
        name: 'Preto Cosmos',
        hex: '#171A21',
        image: '/cars/colors/king/cosmos-black.jpg',
      },
      {
        name: 'Azul Inkstone',
        hex: '#285178',
        image: '/cars/colors/king/inkstone-blue.jpg',
      },
    ],
    highlights: [
      'Faz mais de 25 km/l no ciclo urbano combinando elétrico + combustão',
      'Vai de Rio Branco a Cruzeiro do Sul e volta com extrema economia',
      'Mais potente e equipado que os sedãs médios tradicionais',
    ],
    acrePitch:
      'Escolha nº 1 de quem viaja pela BR-364 e BR-317: roda no elétrico na cidade e viaja longe sem depender de eletroposto.',
    energyCostPerKm: 0.24,
  },
  {
    id: 'atto-2',
    slug: 'atto-2',
    name: 'BYD Atto 2 DM-i',
    tagline: 'SUV compacto Super Híbrido Flex — roda com gasolina, etanol ou tomada.',
    powertrain: 'DM-i',
    powertrainLabel: 'Híbrido DM-i Flex',
    bodyStyle: 'SUV',
    seats: 5,
    badge: 'Híbrido Flex',
    startingPrice: 149990,
    priceFormatted: 'R$ 149.990',
    image: '/cars/atto-2.webp',
    specs: {
      power: '177 cv (GL) a 197 cv (GS)',
      torque: '300 Nm',
      zeroToHundred: '8,4 s',
      battery: 'Blade 7,85 kWh a 18,03 kWh',
      electricRange: '45 km a 110 km (NEDC EV)',
      combinedRange: 'Até 1.045 km (NEDC)',
      charging: 'AC + sistema híbrido plug-in Flex',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'Atto 2 DM-i GL Flex',
        priceFormatted: 'A partir de R$ 149.990',
        highlight: '177 cv, híbrido plug-in Flex com autonomia de até 1.000 km',
      },
      {
        name: 'Atto 2 DM-i GS Flex',
        priceFormatted: 'A partir de R$ 169.990',
        highlight: '197 cv, bateria 18 kWh e até 110 km puramente elétrico',
      },
    ],
    colors: [
      {
        name: 'Azul Malachite',
        hex: '#105E82',
        image: '/cars/colors/atto-2/malachite-darkcyan.webp',
      },
      {
        name: 'Branco Skiing',
        hex: '#F3F4F6',
        image: '/cars/colors/atto-2/skiing-white.webp',
      },
      {
        name: 'Cinza Time',
        hex: '#667085',
        image: '/cars/colors/atto-2/time-grey.webp',
      },
      {
        name: 'Preto Obsidian',
        hex: '#14171C',
        image: '/cars/colors/atto-2/obsidian-black.webp',
      },
    ],
    highlights: [
      'Tecnologia Super Híbrida Flex adaptada ao combustível brasileiro',
      'Preço de SUV compacto a combustão com tecnologia plug-in',
      'Autonomia combinada superior a 1.000 km',
    ],
    acrePitch:
      'O SUV híbrido plug-in mais acessível para o Acre: use na tomada em Rio Branco e abasteça normalmente no interior.',
    energyCostPerKm: 0.25,
  },
  {
    id: 'song-pro',
    slug: 'song-pro',
    name: 'BYD Song Pro DM-i',
    tagline: 'SUV médio Super Híbrido Flex — espaço familiar e eficiência extrema.',
    powertrain: 'DM-i',
    powertrainLabel: 'Híbrido DM-i Flex',
    bodyStyle: 'SUV',
    seats: 5,
    badge: 'Híbrido Flex',
    startingPrice: 189800,
    priceFormatted: 'R$ 189.800',
    image: '/cars/song-pro.png',
    specs: {
      power: '223 cv (GL) a 235 cv (GS)',
      torque: '400 Nm a 420 Nm',
      zeroToHundred: '7,9 s (GS) / 8,3 s (GL)',
      battery: 'Blade 12,9 kWh (GL) / 18,3 kWh (GS)',
      electricRange: '71 km a 110 km (NEDC EV)',
      combinedRange: 'Até 1.100 km (NEDC)',
      charging: 'AC até 6,6 kW + geração térmica',
      drive: 'Dianteira (FWD)',
    },
    versions: [
      {
        name: 'Song Pro DM-i GL',
        priceFormatted: 'A partir de R$ 189.800',
        highlight: 'SUV grande de 4,73 m com tecnologia híbrida plug-in',
      },
      {
        name: 'Song Pro DM-i GS',
        priceFormatted: 'A partir de R$ 199.800',
        highlight: '235 cv, bateria 18,3 kWh e mais de 1.100 km combinados',
      },
    ],
    colors: [
      {
        name: 'Azul Atlântida',
        hex: '#3B5B82',
        image: '/cars/colors/song-pro/azul-atlantida.webp',
      },
      {
        name: 'Branco Snow',
        hex: '#F3F4F6',
        image: '/cars/colors/song-pro/snow-white.webp',
      },
      {
        name: 'Cinza Time',
        hex: '#6E7781',
        image: '/cars/colors/song-pro/time-grey.webp',
      },
      {
        name: 'Preto Obsidian',
        hex: '#14171D',
        image: '/cars/colors/song-pro/obsidian-black.webp',
      },
    ],
    highlights: [
      '4,73 metros de comprimento com porta-malas de 520 litros',
      'Rodagem silenciosa e suave com sistema Super DM-i',
      'Excelente custo-benefício frente a SUVs médios a gasolina',
    ],
    acrePitch:
      'Um dos SUVs favoritos das famílias do Acre: tamanho generoso, conforto na estrada e gasto mínimo de combustível.',
    energyCostPerKm: 0.25,
  },
  {
    id: 'song-plus',
    slug: 'song-plus',
    name: 'BYD Song Plus DM-i',
    tagline: 'O SUV Super Híbrido líder do Brasil — até 1.200 km de autonomia.',
    powertrain: 'DM-i',
    powertrainLabel: 'Super Híbrido DM-i',
    bodyStyle: 'SUV',
    seats: 5,
    featuredHero: true,
    badge: 'SUV Líder',
    startingPrice: 239800,
    priceFormatted: 'R$ 239.800',
    image: '/cars/song-plus.webp',
    specs: {
      power: '235 cv (DM-i) a 324 cv (Premium AWD)',
      torque: '400 Nm a 570 Nm',
      zeroToHundred: '5,2 s (Premium) / 7,9 s (DM-i)',
      battery: 'Blade 18,3 kWh a 26,6 kWh',
      electricRange: '68 km a 135 km (EV)',
      combinedRange: 'Até 1.200 km (NEDC)',
      charging: 'AC + DC rápido (Premium)',
      drive: 'FWD ou AWD (Premium)',
    },
    versions: [
      {
        name: 'Song Plus DM-i',
        priceFormatted: 'A partir de R$ 239.800',
        highlight: 'Teto panorâmico, ADAS completo, som Infinity e 1.200 km',
      },
      {
        name: 'Song Plus Premium AWD',
        priceFormatted: 'A partir de R$ 299.800',
        highlight: '324 cv, tração integral AWD e bateria Blade de 26,6 kWh',
      },
    ],
    colors: [
      {
        name: 'Branco Snow',
        hex: '#F3F5F8',
        image: '/cars/colors/song-plus/snow-white.jpg',
      },
      {
        name: 'Cinza Time',
        hex: '#6C737E',
        image: '/cars/colors/song-plus/time-grey.jpg',
      },
      {
        name: 'Cinza Smoke',
        hex: '#8C98A4',
        image: '/cars/colors/song-plus/smoke-grey.jpg',
      },
      {
        name: 'Preto Delan',
        hex: '#14171D',
        image: '/cars/colors/song-plus/delan-black.jpg',
      },
    ],
    highlights: [
      'Vidros acústicos duplos, teto solar panorâmico e bancos ventilados',
      'Head-Up Display, câmera 360° HD e pacote ADAS completo',
      'Disponível também na versão Premium AWD de 324 cv',
    ],
    acrePitch:
      'Referência absoluta em Rio Branco e no interior: luxo de importado com autonomia para atravessar o Acre inteiro.',
    energyCostPerKm: 0.25,
  },
  {
    id: 'shark',
    slug: 'shark',
    name: 'BYD Shark',
    tagline: 'A picape 4x4 híbrida plug-in mais potente da categoria: 437 cv.',
    powertrain: 'DM-i',
    powertrainLabel: 'Híbrida DMO 4x4',
    bodyStyle: 'Picape',
    seats: 5,
    featuredHero: true,
    badge: 'Picape 4x4 • 437 cv',
    startingPrice: 344990,
    priceFormatted: 'R$ 344.990',
    image: '/cars/shark.webp',
    specs: {
      power: '437 cv',
      torque: '650 Nm',
      zeroToHundred: '5,7 s',
      battery: 'Blade 29,6 kWh',
      electricRange: '57 km (Inmetro) / 100 km (NEDC)',
      combinedRange: 'Até 840 km (NEDC)',
      charging: 'DC rápido 55 kW + tomada V2L na caçamba',
      drive: '4x4 Inteligente (DMO)',
    },
    versions: [
      {
        name: 'BYD Shark GS 4x4',
        priceFormatted: 'A partir de R$ 344.990',
        highlight: '437 cv, 0-100 em 5,7s, caçamba com tomadas V2L e venda direta rural/CNPJ',
      },
    ],
    colors: [
      {
        name: 'Branco Pallas',
        hex: '#F3F4F6',
        image: '/cars/colors/shark/pallas-white.jpg',
      },
      {
        name: 'Cinza Atlantis',
        hex: '#3E5E7A',
        image: '/cars/colors/shark/atlantis-grey.jpg',
      },
      {
        name: 'Preto Obsidian',
        hex: '#181B20',
        image: '/cars/colors/shark/obsidian-black.jpg',
      },
    ],
    highlights: [
      '437 cv de potência — acelera de 0 a 100 km/h em 5,7 segundos',
      'Tomadas na caçamba (V2L) para ligar ferramentas ou equipamentos na fazenda',
      'Condições especiais para Produtor Rural e CNPJ no Acre',
    ],
    acrePitch:
      'Feita para a realidade do Acre: força bruta 4x4 para fazenda e estrada com conforto de SUV de luxo e economia híbrida.',
    energyCostPerKm: 0.34,
  },
  {
    id: 'atto-8',
    slug: 'atto-8',
    name: 'BYD Atto 8 DM-p',
    tagline: 'SUV de 7 lugares Super Híbrido AWD com 488 cv e 0–100 em 4,9s.',
    powertrain: 'DM-i',
    powertrainLabel: 'Super Híbrido DM-p AWD',
    bodyStyle: 'SUV',
    seats: 7,
    badge: '7 Lugares • 488 cv',
    startingPrice: 399990,
    priceFormatted: 'R$ 399.990',
    image: '/cars/atto-8.webp',
    specs: {
      power: '488 cv',
      torque: '675 Nm',
      zeroToHundred: '4,9 s',
      battery: 'Blade 35,6 kWh',
      electricRange: '111 km (Inmetro EV)',
      combinedRange: 'Até 900 km (NEDC)',
      charging: 'DC rápido até 72 kW (30-80% em ~20 min)',
      drive: 'Integral (AWD)',
    },
    versions: [
      {
        name: 'BYD Atto 8 DM-p 7 Lugares',
        priceFormatted: 'A partir de R$ 399.990',
        highlight: '7 lugares, 488 cv AWD, 111 km elétricos no Inmetro e recarga rápida DC',
      },
    ],
    colors: [
      {
        name: 'Cinza Galaxy',
        hex: '#69727D',
        image: '/cars/colors/atto-8/galaxy-grey.webp',
      },
      {
        name: 'Branco Snow',
        hex: '#F5F7FA',
        image: '/cars/colors/atto-8/snow-white.webp',
      },
      {
        name: 'Preto Obsidian',
        hex: '#14171D',
        image: '/cars/colors/atto-8/obsidian-black.webp',
      },
    ],
    highlights: [
      '111 km de autonomia puramente elétrica homologada pelo Inmetro',
      'SUV gigante de 7 lugares com tração integral e 488 cv',
      'Recarga rápida DC de até 72 kW + tanque para viagens longas',
    ],
    acrePitch:
      'O novo gigante de 7 lugares da BYD para famílias e empresários do Acre viajarem com máxima potência e autonomia.',
    energyCostPerKm: 0.29,
  },
];

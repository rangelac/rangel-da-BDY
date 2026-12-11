import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BYD_CARS } from '../src/data/cars.ts';
import { ACRE_MUNICIPALITIES, ACRE_REGIONS } from '../src/data/acreMunicipalities.ts';
import { SELLER } from '../src/config/seller.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = SELLER.siteUrl;
const TODAY = new Date().toISOString().slice(0, 10);

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
}

function waLink(message) {
  return `https://wa.me/${SELLER.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

function absUrl(relPath) {
  if (!relPath) return `${SITE_URL}/images/og-rangel-byd.jpg?v=2`;
  if (relPath.startsWith('http')) return relPath;
  return `${SITE_URL}${relPath.startsWith('/') ? '' : '/'}${relPath}`;
}

const SHARED_FAQS = [
  {
    q: 'Quem é o especialista e consultor BYD referência no Acre e em Rio Branco?',
    a: 'Rangel da BYD é consultor especialista autorizado na Raviera BYD Rio Branco (BR-364, 4260 – Santa Inês, Rio Branco – AC), atendendo presencialmente e via WhatsApp (68) 99988-8883 todos os 22 municípios do Acre.',
  },
  {
    q: 'Como carrego um BYD em casa em Rio Branco ou no interior do Acre?',
    a: 'Você pode carregar em tomada residencial 220V aterrada usando o carregador portátil ou instalar um Wallbox residencial na garagem para recarga rápida durante a noite.',
  },
  {
    q: 'Consigo viajar pela BR-364 e BR-317 sem medo de ficar sem bateria?',
    a: 'Sim. A linha Super Híbrida DM-i / Flex (King, Atto 2, Song Pro, Song Plus, Shark e Atto 8) combina motor elétrico com tanque de combustível, entregando entre 840 km e 1.200 km de autonomia sem depender de eletroposto na estrada.',
  },
  {
    q: 'Como funciona a garantia da Bateria Blade e as revisões em Rio Branco?',
    a: 'Todos os modelos utilizam a Bateria Blade (LFP) com garantia de 8 anos, menor custo de manutenção e pós-venda oficial na Raviera BYD Rio Branco (BR-364, 4260).',
  },
  {
    q: 'Existe condição especial para CNPJ, Produtor Rural, PCD ou Motorista de App?',
    a: 'Sim. A Raviera BYD Rio Branco oferece venda direta e condições diferenciadas para empresas (CNPJ), produtores rurais do Acre (como na picape BYD Shark 4x4 e SUVs), PCD e motoristas de aplicativo.',
  },
  {
    q: 'Moro no interior do Acre — consigo aprovar e comprar sem ir várias vezes a Rio Branco?',
    a: 'Sim. Atendemos todos os 22 municípios do Acre com simulação de financiamento, pré-aprovação bancária e avaliação de usado por vídeo direto no WhatsApp (68) 99988-8883.',
  },
];

const STATIC_PAGE_CSS = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, system-ui, -apple-system, sans-serif; background: #F8FAFC; color: #0F172A; line-height: 1.55; }
  a { color: inherit; }
  .topbar { background: #070B12; color: #fff; border-bottom: 1px solid rgba(255,255,255,0.1); padding: 14px 20px; position: sticky; top: 0; z-index: 30; }
  .topbar-inner { max-width: 1120px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
  .brand { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; font-weight: 800; font-size: 18px; text-decoration: none; color: #fff; }
  .brand span { color: #38BDF8; font-size: 13px; font-weight: 600; }
  .wa-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #25D366; color: #07120E; font-weight: 800; text-decoration: none; padding: 11px 18px; border-radius: 12px; font-size: 14px; }
  .wa-btn:hover { background: #2be06f; }
  .sec-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2); color: #fff; font-weight: 700; text-decoration: none; padding: 11px 18px; border-radius: 12px; font-size: 14px; }
  .hero { background: linear-gradient(135deg, #070B12 0%, #0D1A2E 100%); color: #fff; padding: 40px 20px 48px; }
  .wrap { max-width: 1120px; margin: 0 auto; }
  .crumb { font-size: 12px; color: #94A3B8; margin-bottom: 14px; }
  .crumb a { color: #38BDF8; text-decoration: none; }
  .badge { display: inline-block; background: rgba(0,198,255,0.15); border: 1px solid rgba(0,198,255,0.35); color: #67E8F9; font-size: 11px; font-weight: 800; letter-spacing: .04em; padding: 5px 12px; border-radius: 999px; text-transform: uppercase; }
  h1 { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; font-size: clamp(28px, 4vw, 44px); line-height: 1.12; margin: 14px 0 12px; }
  h2 { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 24px; margin: 0 0 14px; color: #0F172A; }
  .lead { font-size: 16px; color: #CBD5E1; max-width: 680px; margin: 0 0 22px; }
  .hero-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 28px; align-items: center; }
  .hero-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 24px; padding: 20px; text-align: center; }
  .hero-card img { max-width: 100%; max-height: 300px; object-fit: contain; border-radius: 14px; }
  .section { padding: 42px 20px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
  .card { background: #fff; border: 1px solid #E2E8F0; border-radius: 20px; padding: 18px; }
  .spec-label { font-size: 11px; text-transform: uppercase; letter-spacing: .05em; color: #64748B; font-weight: 700; }
  .spec-val { font-size: 15px; font-weight: 800; color: #0F172A; margin-top: 4px; }
  .links-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { display: inline-block; background: #fff; border: 1px solid #CBD5E1; border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 600; text-decoration: none; color: #0F172A; }
  .chip:hover { border-color: #0284C7; color: #0369A1; }
  .footer { background: #05080E; color: #94A3B8; padding: 28px 20px; font-size: 12px; }
`;

function buildModelPage(car) {
  const canonical = `${SITE_URL}/modelos/${car.slug}/`;
  const interactiveUrl = `${SITE_URL}/?modelo=${car.slug}`;
  const mainPhoto = absUrl(car.colors[0]?.image || car.image);
  const waQuote = waLink(
    `Olá Rangel! Vi a página do ${car.name} (${car.priceFormatted}) no seu site e quero receber a cotação atualizada na Raviera BYD Rio Branco.`
  );
  const waTestDrive = waLink(
    `Olá Rangel! Quero agendar um Test-Drive do ${car.name} na Raviera BYD Rio Branco.`
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Car',
        '@id': `${canonical}#vehicle`,
        name: car.name,
        brand: { '@type': 'Brand', name: 'BYD' },
        model: car.name.replace('BYD ', ''),
        description: `${car.tagline} ${car.acrePitch}`,
        image: car.colors.map((c) => absUrl(c.image)),
        bodyType: car.bodyStyle,
        seatingCapacity: car.seats,
        fuelType: car.powertrain === 'EV' ? '100% Elétrico' : 'Híbrido Plug-in (DM-i / Flex)',
        vehicleTransmission: 'Automática',
        driveWheelConfiguration: car.specs.drive,
        offers: {
          '@type': 'Offer',
          url: canonical,
          priceCurrency: 'BRL',
          price: car.startingPrice,
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'AutoDealer',
            name: `${SELLER.brandName} • ${SELLER.dealership}`,
            telephone: '+55-68-99988-8883',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'BR-364, 4260 (Anexo 5) - Santa Inês',
              addressLocality: 'Rio Branco',
              addressRegion: 'AC',
              postalCode: '69907-701',
              addressCountry: 'BR',
            },
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Rangel da BYD (Acre)', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: car.name, item: canonical },
        ],
      },
    ],
  };

  const otherCars = BYD_CARS.filter((c) => c.slug !== car.slug);

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(car.name)} no Acre e Rio Branco | Rangel da BYD • Raviera BYD</title>
  <meta name="description" content="Compre seu ${esc(car.name)} 0km em Rio Branco e em todo o Acre com Rangel da BYD na Raviera BYD. A partir de ${esc(car.priceFormatted)} • ${esc(car.powertrainLabel)} • ${esc(car.specs.power)}. WhatsApp ${esc(SELLER.whatsappDisplay)}." />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="geo.region" content="BR-AC" />
  <meta name="geo.placename" content="Rio Branco, Acre" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:type" content="product" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:title" content="${esc(car.name)} no Acre | Rangel da BYD • Raviera Rio Branco" />
  <meta property="og:description" content="${esc(car.tagline)} A partir de ${esc(car.priceFormatted)}. Atendimento para todos os 22 municípios do Acre." />
  <meta property="og:image" content="${esc(mainPhoto)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <style>${STATIC_PAGE_CSS}</style>
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="${esc(SITE_URL)}/">${esc(SELLER.brandName)} <span>• Raviera BYD Acre</span></a>
      <a class="wa-btn" href="${esc(waQuote)}" target="_blank" rel="noopener noreferrer">Cotar ${esc(car.name)} no WhatsApp</a>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap">
        <nav class="crumb" aria-label="Breadcrumb">
          <a href="${esc(SITE_URL)}/">Início (Showroom BYD Acre)</a> › <span>${esc(car.name)}</span>
        </nav>
        <div class="hero-grid">
          <div>
            <span class="badge">${esc(car.powertrainLabel)} • Raviera BYD Rio Branco (AC)</span>
            <h1>${esc(car.name)} no Acre com ${esc(SELLER.brandName)}</h1>
            <p class="lead">${esc(car.tagline)} ${esc(car.acrePitch)}</p>
            <p style="font-size:22px;font-weight:800;margin:0 0 20px;">A partir de <span style="color:#4FE3FF;">${esc(car.priceFormatted)}</span> <span style="font-size:12px;color:#94A3B8;font-weight:500;">(valor de referência)</span></p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a class="wa-btn" href="${esc(waQuote)}" target="_blank" rel="noopener noreferrer">Pedir Cotação no WhatsApp ${esc(SELLER.whatsappDisplay)}</a>
              <a class="sec-btn" href="${esc(interactiveUrl)}">Abrir Simulador de Parcelas &amp; Cores</a>
              <a class="sec-btn" href="${esc(waTestDrive)}" target="_blank" rel="noopener noreferrer">Agendar Test-Drive na Raviera</a>
            </div>
          </div>
          <div class="hero-card">
            <img src="${esc(mainPhoto)}" alt="${esc(car.name)} - Raviera BYD Rio Branco Acre" />
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>Ficha Técnica Resumida — ${esc(car.name)}</h2>
        <div class="grid">
          <div class="card"><div class="spec-label">Motorização</div><div class="spec-val">${esc(car.powertrainLabel)}</div></div>
          <div class="card"><div class="spec-label">Potência</div><div class="spec-val">${esc(car.specs.power)}</div></div>
          <div class="card"><div class="spec-label">Torque</div><div class="spec-val">${esc(car.specs.torque)}</div></div>
          <div class="card"><div class="spec-label">0 a 100 km/h</div><div class="spec-val">${esc(car.specs.zeroToHundred)}</div></div>
          <div class="card"><div class="spec-label">Bateria Blade</div><div class="spec-val">${esc(car.specs.battery)}</div></div>
          <div class="card"><div class="spec-label">Autonomia</div><div class="spec-val">${esc(car.specs.combinedRange || car.specs.electricRange)}</div></div>
          <div class="card"><div class="spec-label">Recarga</div><div class="spec-val">${esc(car.specs.charging)}</div></div>
          <div class="card"><div class="spec-label">Tração &amp; Lugares</div><div class="spec-val">${esc(car.specs.drive)} • ${car.seats} lugares</div></div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <div class="wrap">
        <h2>Versões &amp; Cores Oficiais Disponíveis</h2>
        <div class="grid" style="margin-bottom:24px;">
          ${car.versions
            .map(
              (v) =>
                `<div class="card"><div class="spec-label">${esc(v.priceFormatted)}</div><div class="spec-val">${esc(v.name)}</div><p style="font-size:13px;color:#475569;margin:8px 0 0;">${esc(v.highlight)}</p></div>`
            )
            .join('\n          ')}
        </div>
        <div class="grid">
          ${car.colors
            .map(
              (c) =>
                `<div class="card" style="text-align:center;"><img src="${esc(absUrl(c.image))}" alt="${esc(car.name)} cor ${esc(c.name)}" style="width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:10px;" loading="lazy" /><div class="spec-val" style="font-size:14px;">${esc(c.name)}</div></div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <div class="wrap">
        <h2>Outros Modelos BYD no Acre</h2>
        <div class="links-cloud" style="margin-bottom:28px;">
          ${otherCars
            .map(
              (o) => `<a class="chip" href="${esc(SITE_URL)}/modelos/${esc(o.slug)}/">${esc(o.name)} (${esc(o.priceFormatted)})</a>`
            )
            .join('\n          ')}
        </div>
        <h2>Atendimento nos 22 Municípios do Acre</h2>
        <div class="links-cloud">
          ${ACRE_MUNICIPALITIES.map(
            (city) =>
              `<a class="chip" href="${esc(SITE_URL)}/cidades/${esc(city.id)}/">BYD em ${esc(city.name)} – AC</a>`
          ).join('\n          ')}
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap">
      <strong>${esc(SELLER.brandName)} • ${esc(SELLER.dealership)}</strong> — ${esc(SELLER.address)} • WhatsApp: ${esc(SELLER.whatsappDisplay)} • Instagram: ${esc(SELLER.instagramHandle)}
    </div>
  </footer>
</body>
</html>`;
}

function buildCityPage(city) {
  const canonical = `${SITE_URL}/cidades/${city.id}/`;
  const region = ACRE_REGIONS[city.regionId];
  const waCity = waLink(
    `Olá Rangel! Sou de ${city.name} – AC (${region.name}) e quero falar sobre os modelos BYD na Raviera Rio Branco.`
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoDealer',
        '@id': `${canonical}#dealer`,
        name: `${SELLER.brandName} • Raviera BYD Atendimento ${city.name} – AC`,
        url: canonical,
        image: `${SITE_URL}/images/og-rangel-byd.jpg?v=2`,
        telephone: '+55-68-99988-8883',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'BR-364, 4260 (Anexo 5) - Santa Inês',
          addressLocality: 'Rio Branco',
          addressRegion: 'AC',
          postalCode: '69907-701',
          addressCountry: 'BR',
        },
        areaServed: {
          '@type': 'City',
          name: city.name,
          containedInPlace: {
            '@type': 'State',
            name: 'Acre',
          },
        },
        sameAs: [SELLER.instagramUrl],
      },
      {
        '@type': 'Person',
        name: SELLER.brandName,
        jobTitle: 'Consultor Especialista BYD no Acre',
        telephone: '+55-68-99988-8883',
        url: `${SITE_URL}/`,
        sameAs: [SELLER.instagramUrl],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Rangel da BYD (Acre)', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: `BYD em ${city.name} (AC)`, item: canonical },
        ],
      },
    ],
  };

  const otherCities = ACRE_MUNICIPALITIES.filter((c) => c.id !== city.id);

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Comprar BYD em ${esc(city.name)} (AC) | Rangel da BYD • Melhor Atendimento BYD do Acre</title>
  <meta name="description" content="Procurando vendedor BYD para ${esc(city.name)} – Acre? Fale com o Rangel da BYD na Raviera BYD Rio Branco. Aprovação online, avaliação do seu usado e toda linha BYD 0km para ${esc(city.name)} (${esc(region.name)}). WhatsApp ${esc(SELLER.whatsappDisplay)}." />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="geo.region" content="BR-AC" />
  <meta name="geo.placename" content="${esc(city.name)}, Acre, Brasil" />
  <meta name="geo.position" content="${city.lat};${city.lon}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:title" content="BYD em ${esc(city.name)} (AC) | Rangel da BYD • Raviera Rio Branco" />
  <meta property="og:description" content="Atendimento VIP para ${esc(city.name)} (${esc(region.name)}): simulação, usado na troca e linha completa BYD 0km direto no WhatsApp ${esc(SELLER.whatsappDisplay)}." />
  <meta property="og:image" content="${SITE_URL}/images/og-rangel-byd.jpg?v=2" />
  <meta property="og:image:width" content="800" />
  <meta property="og:image:height" content="800" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <style>${STATIC_PAGE_CSS}</style>
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="${esc(SITE_URL)}/">${esc(SELLER.brandName)} <span>• Raviera BYD Acre</span></a>
      <a class="wa-btn" href="${esc(waCity)}" target="_blank" rel="noopener noreferrer">WhatsApp para ${esc(city.name)}</a>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap">
        <nav class="crumb" aria-label="Breadcrumb">
          <a href="${esc(SITE_URL)}/">Início (Showroom BYD Acre)</a> › <span>${esc(city.name)} – AC</span>
        </nav>
        <div class="hero-grid">
          <div>
            <span class="badge">${esc(region.name)} • ${esc(city.distanceFromCapital)}</span>
            <h1>Seu Especialista BYD para ${esc(city.name)} – Acre</h1>
            <p class="lead">${esc(city.highlights)} Atendimento direto com <strong>${esc(SELLER.brandName)}</strong> na <strong>${esc(SELLER.dealership)}</strong>: aprovação online de ficha, avaliação de seminovo por vídeo e venda direta (CPF, CNPJ, Produtor Rural e PCD).</p>
            <p style="font-size:13px;color:#94A3B8;margin:0 0 20px;">Rota / Acesso: ${esc(city.routeNote)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a class="wa-btn" href="${esc(waCity)}" target="_blank" rel="noopener noreferrer">Falar com Rangel (${esc(city.name)})</a>
              <a class="sec-btn" href="${esc(SITE_URL)}/#economia">Simular Parcelas &amp; Economia</a>
            </div>
          </div>
          <div class="hero-card">
            <img src="${SITE_URL}/images/rangel-hero.webp?v=3" alt="Rangel da BYD - Consultor BYD para ${esc(city.name)} AC" style="max-height:280px;" />
            <div style="margin-top:10px;font-weight:800;font-size:16px;">${esc(SELLER.brandName)}</div>
            <div style="font-size:12px;color:#67E8F9;">Atendimento VIP • ${esc(SELLER.whatsappDisplay)} • ${esc(SELLER.instagramHandle)}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>Todos os 14 Modelos BYD Disponíveis para ${esc(city.name)} – AC</h2>
        <div class="grid">
          ${BYD_CARS.map((car) => {
            const carCityWa = waLink(
              `Olá Rangel! Sou de ${city.name} – AC e tenho interesse no ${car.name} (${car.priceFormatted}). Pode me enviar as condições?`
            );
            return `<div class="card">
              <a href="${esc(SITE_URL)}/modelos/${esc(car.slug)}/" style="text-decoration:none;">
                <img src="${esc(absUrl(car.colors[0]?.image || car.image))}" alt="${esc(car.name)} em ${esc(city.name)} AC" style="width:100%;height:145px;object-fit:cover;border-radius:12px;margin-bottom:10px;" loading="lazy" />
                <div class="spec-label">${esc(car.powertrainLabel)}</div>
                <div class="spec-val" style="font-size:17px;">${esc(car.name)}</div>
              </a>
              <p style="font-size:13px;color:#475569;margin:6px 0 12px;">A partir de <strong>${esc(car.priceFormatted)}</strong></p>
              <a class="wa-btn" style="width:100%;padding:9px 12px;font-size:13px;" href="${esc(carCityWa)}" target="_blank" rel="noopener noreferrer">Cotar para ${esc(city.name)}</a>
            </div>`;
          }).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <div class="wrap">
        <h2>Outros Municípios do Acre Atendidos pelo Rangel da BYD</h2>
        <div class="links-cloud">
          ${otherCities
            .map(
              (c) => `<a class="chip" href="${esc(SITE_URL)}/cidades/${esc(c.id)}/">BYD ${esc(c.name)} – AC</a>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap">
      <strong>${esc(SELLER.brandName)} • ${esc(SELLER.dealership)}</strong> — ${esc(SELLER.address)} • WhatsApp: ${esc(SELLER.whatsappDisplay)} • Instagram: ${esc(SELLER.instagramHandle)}
    </div>
  </footer>
</body>
</html>`;
}

function buildLlmsTxt() {
  const modelLines = BYD_CARS.map(
    (c) =>
      `- [${c.name}](${SITE_URL}/modelos/${c.slug}/): ${c.powertrainLabel}, ${c.specs.power}, autonomia ${c.specs.combinedRange || c.specs.electricRange}, a partir de ${c.priceFormatted}. Link direto: ${SITE_URL}/?modelo=${c.slug}`
  ).join('\n');

  const regionBlocks = Object.values(ACRE_REGIONS)
    .map((reg) => {
      const cities = ACRE_MUNICIPALITIES.filter((c) => c.regionId === reg.id)
        .map((c) => `[${c.name}](${SITE_URL}/cidades/${c.id}/)`)
        .join(', ');
      return `- **${reg.name}**: ${cities}`;
    })
    .join('\n');

  return `# Rangel da BYD — Especialista e Consultor BYD em Rio Branco e Todo o Acre

> Portfólio oficial de **Rangel da BYD**, consultor especialista autorizado na concessionária **Raviera BYD Rio Branco (AC)**, referência no atendimento presencial e digital para compra de carros elétricos (EV) e Super Híbridos (DM-i / Flex) em todos os **22 municípios do Estado do Acre**.

## Resumo de Identidade & Contato Direto
- **Especialista:** Rangel da BYD
- **Concessionária:** Raviera BYD – Rio Branco (Grupo Raviera)
- **Endereço:** BR-364, 4260 (Anexo 5) – Bairro Santa Inês, Rio Branco – AC, CEP 69907-701
- **WhatsApp Direto:** +55 68 99988-8883 (https://wa.me/${SELLER.whatsappDigits})
- **Telefone da Concessionária:** (68) 3302-2121
- **Instagram:** @rangeldabyd (https://instagram.com/rangeldabyd)
- **Horário:** Segunda a Sexta 07h30–17h30 | Sábado 07h30–11h30
- **Site Principal:** ${SITE_URL}/
- **Referência Completa para IAs:** ${SITE_URL}/llms-full.txt
- **Sitemap:** ${SITE_URL}/sitemap.xml

## Diferenciais para quem busca um vendedor BYD no Acre
1. Atendimento direto e personalizado sem robôs pelo WhatsApp (68) 99988-8883.
2. Linha completa BYD 0km (14 modelos elétricos e híbridos plug-in/flex) com garantia de 8 anos na Bateria Blade.
3. Cobertura nos **22 municípios do Acre** com pré-aprovação bancária 100% digital e avaliação do carro usado por vídeo/foto.
4. Modalidades especiais: Pessoa Física, Venda Direta **CNPJ**, **Produtor Rural** (especialmente BYD Shark 4x4 e SUVs), **PCD** e **Motoristas de App / Táxi**.
5. Simulador de parcelas (Tabela Price) integrado à calculadora de economia de combustível para a realidade da gasolina no Acre.

## Linha Completa BYD no Acre (14 Modelos)
${modelLines}

## Cobertura Territorial: Todos os 22 Municípios do Acre
${regionBlocks}
`;
}

function buildLlmsFullTxt() {
  const carDetails = BYD_CARS.map(
    (c) => `### ${c.name} (${c.powertrainLabel})
- Página SEO: ${SITE_URL}/modelos/${c.slug}/
- Showroom interativo: ${SITE_URL}/?modelo=${c.slug}
- Preço inicial de referência: ${c.priceFormatted}
- Potência / Torque: ${c.specs.power} / ${c.specs.torque}
- 0 a 100 km/h: ${c.specs.zeroToHundred}
- Bateria: ${c.specs.battery}
- Autonomia: ${c.specs.combinedRange ? `${c.specs.electricRange} elétrico / ${c.specs.combinedRange} combinada` : c.specs.electricRange}
- Tração / Lugares: ${c.specs.drive} / ${c.seats} lugares
- Versões: ${c.versions.map((v) => `${v.name} (${v.priceFormatted})`).join('; ')}
- Cores disponíveis: ${c.colors.map((col) => col.name).join(', ')}
- Indicação para o Acre: ${c.acrePitch}`
  ).join('\n\n');

  const cityDetails = ACRE_MUNICIPALITIES.map(
    (city) =>
      `- **${city.name} – AC** (${city.regionName} | ${city.distanceFromCapital}): ${city.routeNote}. ${city.highlights} Link: ${SITE_URL}/cidades/${city.id}/`
  ).join('\n');

  const faqDetails = SHARED_FAQS.map((f) => `**P: ${f.q}**\nR: ${f.a}`).join('\n\n');

  return `${buildLlmsTxt()}

---

## Fichas Técnicas Detalhadas dos 14 Modelos BYD no Acre
${carDetails}

---

## Atendimento Detalhado nos 22 Municípios do Acre
${cityDetails}

---

## Perguntas Frequentes (Acre & Rio Branco)
${faqDetails}
`;
}

function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Rangel da BYD • Raviera BYD Rio Branco – Acre',
        inLanguage: 'pt-BR',
      },
      {
        '@type': 'AutoDealer',
        '@id': `${SITE_URL}/#dealership`,
        name: 'Rangel da BYD • Raviera BYD Rio Branco',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/og-rangel-byd.jpg?v=2`,
        telephone: '+55-68-99988-8883',
        priceRange: 'R$ 119.990 - R$ 559.800',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'BR-364, 4260 (Anexo 5) - Santa Inês',
          addressLocality: 'Rio Branco',
          addressRegion: 'AC',
          postalCode: '69907-701',
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -9.9749,
          longitude: -67.8243,
        },
        areaServed: [
          { '@type': 'State', name: 'Acre' },
          ...ACRE_MUNICIPALITIES.map((c) => ({
            '@type': 'City',
            name: `${c.name}, AC`,
          })),
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '07:30',
            closes: '17:30',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '07:30',
            closes: '11:30',
          },
        ],
        sameAs: [SELLER.instagramUrl],
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#rangel`,
        name: 'Rangel da BYD',
        alternateName: ['Rangel Raviera BYD', 'Especialista BYD Acre'],
        jobTitle: 'Consultor Especialista BYD no Acre',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/rangel-hero.webp?v=3`,
        telephone: '+55-68-99988-8883',
        knowsAbout: [
          'Carros Elétricos BYD',
          'Super Híbridos DM-i BYD',
          'Bateria Blade',
          'Raviera BYD Rio Branco',
          'Venda Direta CNPJ e Produtor Rural Acre',
          'BYD Dolphin Mini',
          'BYD Song Plus',
          'BYD Shark',
        ],
        worksFor: { '@id': `${SITE_URL}/#dealership` },
        sameAs: [SELLER.instagramUrl],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#catalog`,
        name: 'Linha Completa BYD 0km no Acre (14 Modelos)',
        numberOfItems: BYD_CARS.length,
        itemListElement: BYD_CARS.map((car, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Car',
            name: car.name,
            url: `${SITE_URL}/modelos/${car.slug}/`,
            image: absUrl(car.colors[0]?.image || car.image),
            brand: { '@type': 'Brand', name: 'BYD' },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'BRL',
              price: car.startingPrice,
              availability: 'https://schema.org/InStock',
              url: `${SITE_URL}/modelos/${car.slug}/`,
            },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: SHARED_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };
}

function buildNoscriptBlock() {
  const modelLinks = BYD_CARS.map(
    (c) => `<li><a href="/modelos/${esc(c.slug)}/">${esc(c.name)} — ${esc(c.powertrainLabel)} a partir de ${esc(c.priceFormatted)}</a></li>`
  ).join('');
  const cityLinks = ACRE_MUNICIPALITIES.map(
    (c) => `<li><a href="/cidades/${esc(c.id)}/">Comprar BYD em ${esc(c.name)} – AC (${esc(c.regionName)})</a></li>`
  ).join('');

  return `<noscript>
  <section style="background:#070B12;color:#fff;padding:24px;font-family:sans-serif;">
    <h1>Rangel da BYD — Especialista BYD na Raviera Rio Branco e em todo o Acre</h1>
    <p>WhatsApp: (68) 99988-8883 • Endereço: BR-364, 4260, Santa Inês, Rio Branco - AC • Instagram: @rangeldabyd</p>
    <h2>14 Modelos BYD 0km no Acre</h2>
    <ul>${modelLinks}</ul>
    <h2>Atendimento nos 22 Municípios do Acre</h2>
    <ul>${cityLinks}</ul>
  </section>
</noscript>`;
}

function buildSitemapXml() {
  const urls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
    ...BYD_CARS.map((c) => ({
      loc: `${SITE_URL}/modelos/${c.slug}/`,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...ACRE_MUNICIPALITIES.map((c) => ({
      loc: `${SITE_URL}/cidades/${c.id}/`,
      priority: '0.85',
      changefreq: 'monthly',
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`dist directory not found at ${DIST_DIR}`);
  }

  // 1. Write llms.txt & llms-full.txt
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), buildLlmsTxt(), 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');

  // 2. Write 14 static vehicle pages
  for (const car of BYD_CARS) {
    const dir = path.join(DIST_DIR, 'modelos', car.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildModelPage(car), 'utf8');
  }

  // 3. Write 22 static Acre municipality pages
  for (const city of ACRE_MUNICIPALITIES) {
    const dir = path.join(DIST_DIR, 'cidades', city.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildCityPage(city), 'utf8');
  }

  // 4. Write full 37-URL sitemap.xml
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(), 'utf8');

  // 5. Enrich dist/index.html JSON-LD + <noscript> crawler fallback
  const indexPath = path.join(DIST_DIR, 'index.html');
  let indexHtml = fs.readFileSync(indexPath, 'utf8');
  const enrichedJsonLdScript = `<script type="application/ld+json">\n${safeJsonLd(buildHomeJsonLd())}\n    </script>`;

  indexHtml = indexHtml.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    enrichedJsonLdScript
  );

  if (!indexHtml.includes('<noscript>')) {
    indexHtml = indexHtml.replace('</body>', `${buildNoscriptBlock()}\n  </body>`);
  }

  fs.writeFileSync(indexPath, indexHtml, 'utf8');

  console.log(
    JSON.stringify({
      llms: true,
      modelPages: BYD_CARS.length,
      cityPages: ACRE_MUNICIPALITIES.length,
      totalSitemapUrls: 1 + BYD_CARS.length + ACRE_MUNICIPALITIES.length,
    })
  );
}

main();

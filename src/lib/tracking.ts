import { TRACKING_CONFIG } from '../config/tracking';

export interface AttributionParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  ttclid?: string;
  gbraid?: string;
  wbraid?: string;
}

export interface WhatsAppLeadPayload {
  carName?: string;
  carVersion?: string;
  carColor?: string;
  ctaLocation: string;
  city?: string;
  estimatedValue?: number;
  intent?: string;
}

const ATTRIBUTION_KEYS: (keyof AttributionParams)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
  'ttclid',
  'gbraid',
  'wbraid',
];

const STORAGE_KEY = 'rangel_bdy_attribution_v1';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track?: (event: string, data?: Record<string, unknown>) => void;
      page?: () => void;
    };
    clarity?: (...args: unknown[]) => void;
    __RANGEL_TRACKING_LOG__?: Array<{
      timestamp: string;
      event: string;
      payload: Record<string, unknown>;
    }>;
  }
}

let initialized = false;

function injectScript(id: string, src: string, async = true): void {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = async;
  document.head.appendChild(script);
}

function captureAttributionFromUrl(): void {
  if (typeof window === 'undefined') return;
  try {
    const searchParams = new URLSearchParams(window.location.search);
    const existingRaw = window.sessionStorage.getItem(STORAGE_KEY);
    const existing: AttributionParams = existingRaw ? JSON.parse(existingRaw) : {};
    let updated = false;

    for (const key of ATTRIBUTION_KEYS) {
      const val = searchParams.get(key);
      if (val) {
        existing[key] = val;
        updated = true;
      }
    }

    if (updated || !existingRaw) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    }
  } catch {
    // Ignore storage restriction errors in private browsing
  }
}

export function getAttributionParams(): AttributionParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AttributionParams) : {};
  } catch {
    return {};
  }
}

export function getAttributionSummaryTag(): string {
  const attr = getAttributionParams();
  if (attr.utm_campaign) {
    return `Ref: ${attr.utm_source || 'Anúncio'} • ${attr.utm_campaign}`;
  }
  if (attr.gclid || attr.gbraid) return 'Ref: Google Ads';
  if (attr.fbclid) return 'Ref: Meta Ads';
  if (attr.ttclid) return 'Ref: TikTok Ads';
  if (attr.utm_source) return `Ref: ${attr.utm_source}`;
  return '';
}

function logEvent(event: string, payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  window.__RANGEL_TRACKING_LOG__ = window.__RANGEL_TRACKING_LOG__ || [];
  window.__RANGEL_TRACKING_LOG__.push({
    timestamp: new Date().toISOString(),
    event,
    payload,
  });
}

export function initTracking(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  captureAttributionFromUrl();
  window.dataLayer = window.dataLayer || [];

  // Google Tag Manager
  if (TRACKING_CONFIG.gtmId) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    injectScript(
      'rangel-gtm-script',
      `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(TRACKING_CONFIG.gtmId)}`
    );
  }

  // Google Analytics 4 / Google Ads via gtag.js
  const primaryGtagId = TRACKING_CONFIG.ga4Id || TRACKING_CONFIG.googleAdsId;
  if (primaryGtagId) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    if (TRACKING_CONFIG.ga4Id) {
      window.gtag('config', TRACKING_CONFIG.ga4Id, { send_page_view: true });
    }
    if (TRACKING_CONFIG.googleAdsId) {
      window.gtag('config', TRACKING_CONFIG.googleAdsId);
    }
    injectScript(
      'rangel-gtag-script',
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`
    );
  }

  // Meta Pixel
  if (TRACKING_CONFIG.metaPixelId && !window.fbq) {
    const n: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    } = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue?.push(args);
      }
    };
    n.queue = [];
    n.loaded = true;
    n.version = '2.0';
    n.push = n;
    window.fbq = n;
    injectScript('rangel-fbq-script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', TRACKING_CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  // TikTok Pixel
  if (TRACKING_CONFIG.tiktokPixelId) {
    injectScript(
      'rangel-ttq-script',
      `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(
        TRACKING_CONFIG.tiktokPixelId
      )}&lib=ttq`
    );
  }

  // Microsoft Clarity
  if (TRACKING_CONFIG.clarityId) {
    window.clarity =
      window.clarity ||
      function (...args: unknown[]) {
        ((window.clarity as unknown as { q?: unknown[] }).q =
          (window.clarity as unknown as { q?: unknown[] }).q || []).push(args);
      };
    injectScript(
      'rangel-clarity-script',
      `https://www.clarity.ms/tag/${encodeURIComponent(TRACKING_CONFIG.clarityId)}`
    );
  }

  logEvent('page_view_init', {
    path: window.location.pathname,
    attribution: getAttributionParams(),
  });
}

export function trackEvent(eventName: string, payload: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  const enriched = {
    ...payload,
    ...getAttributionParams(),
    page_location: window.location.href,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...enriched });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, enriched);
  }

  logEvent(eventName, enriched);
}

export function trackWhatsAppLead(payload: WhatsAppLeadPayload): void {
  if (typeof window === 'undefined') return;
  const attribution = getAttributionParams();
  const fullPayload: Record<string, unknown> = {
    ...payload,
    ...attribution,
    currency: 'BRL',
    value: payload.estimatedValue ?? 0,
  };

  // GTM dataLayer
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_lead',
    ...fullPayload,
  });

  // Google Analytics 4 + Google Ads Conversion
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'WhatsApp',
      event_label: payload.carName || payload.ctaLocation,
      cta_location: payload.ctaLocation,
      car_name: payload.carName || 'Geral',
      city_ac: payload.city || 'Acre',
      currency: 'BRL',
      value: payload.estimatedValue ?? 0,
    });

    if (TRACKING_CONFIG.googleAdsId && TRACKING_CONFIG.googleAdsWhatsappLabel) {
      window.gtag('event', 'conversion', {
        send_to: `${TRACKING_CONFIG.googleAdsId}/${TRACKING_CONFIG.googleAdsWhatsappLabel}`,
        value: payload.estimatedValue ?? 1.0,
        currency: 'BRL',
      });
    }
  }

  // Meta Pixel
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: payload.carName || 'Atendimento BYD Acre',
      content_category: payload.ctaLocation,
      city: payload.city || 'Rio Branco',
      currency: 'BRL',
      value: payload.estimatedValue ?? 0,
    });
    window.fbq('track', 'Contact', {
      content_name: payload.carName || payload.ctaLocation,
    });
  }

  // TikTok Pixel
  if (window.ttq && typeof window.ttq.track === 'function') {
    window.ttq.track('Contact', {
      content_name: payload.carName || payload.ctaLocation,
      currency: 'BRL',
      value: payload.estimatedValue ?? 0,
    });
  }

  logEvent('whatsapp_lead', fullPayload);
}

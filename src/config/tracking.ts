/**
 * CONFIGURAÇÃO CENTRAL DE RASTREAMENTO E ANÚNCIOS
 * ------------------------------------------------
 * Suporta variáveis de ambiente (.env / Vite) OU preenchimento direto abaixo.
 * Basta colar seus IDs oficiais para ativar automaticamente:
 * - Google Tag Manager (GTM)
 * - Google Analytics 4 (GA4)
 * - Google Ads (ID + Rótulo de Conversão de Clique no WhatsApp)
 * - Meta Pixel (Facebook / Instagram Ads)
 * - TikTok Pixel
 * - Microsoft Clarity (Mapas de calor e gravação de sessão)
 */
export const TRACKING_CONFIG = {
  gtmId: (import.meta.env.VITE_GTM_ID as string | undefined) || '',
  ga4Id: (import.meta.env.VITE_GA4_ID as string | undefined) || '',
  googleAdsId: (import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined) || '',
  googleAdsWhatsappLabel:
    (import.meta.env.VITE_GOOGLE_ADS_WHATSAPP_LABEL as string | undefined) || '',
  metaPixelId: (import.meta.env.VITE_META_PIXEL_ID as string | undefined) || '',
  tiktokPixelId: (import.meta.env.VITE_TIKTOK_PIXEL_ID as string | undefined) || '',
  clarityId: (import.meta.env.VITE_CLARITY_ID as string | undefined) || '',
} as const;

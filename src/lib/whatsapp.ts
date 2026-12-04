import { SELLER } from '../config/seller';
import {
  getAttributionSummaryTag,
  trackWhatsAppLead,
  type WhatsAppLeadPayload,
} from './tracking';

export function buildWhatsAppUrl(message: string, includeAttributionTag = true): string {
  const tag = includeAttributionTag ? getAttributionSummaryTag() : '';
  const finalMessage = tag ? `${message.trim()}\n(${tag})` : message.trim();
  const encoded = encodeURIComponent(finalMessage);
  return `https://wa.me/${SELLER.whatsappDigits}?text=${encoded}`;
}

export function handleWhatsAppLeadClick(payload: WhatsAppLeadPayload): void {
  trackWhatsAppLead(payload);
}

export function openWhatsAppLead(message: string, payload: WhatsAppLeadPayload): void {
  trackWhatsAppLead(payload);
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

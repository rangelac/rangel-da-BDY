import { BYD_CARS, type BydCarModel } from '../data/cars';
import { SELLER } from '../config/seller';

export interface DeepLinkResult {
  car: BydCarModel | null;
  autoOpenModal: boolean;
}

function normalizeKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

export function resolveDeepLinkFromUrl(): DeepLinkResult {
  if (typeof window === 'undefined') {
    return { car: null, autoOpenModal: false };
  }

  const params = new URLSearchParams(window.location.search);
  const rawModel =
    params.get('modelo') || params.get('carro') || params.get('model') || '';
  const autoOpenModal =
    params.get('abrir') === '1' ||
    params.get('detalhes') === '1' ||
    params.get('modal') === '1';

  const trimmed = rawModel.trim().toLowerCase();
  if (!trimmed) {
    return { car: null, autoOpenModal: false };
  }

  const normalized = normalizeKey(trimmed);

  const exact = BYD_CARS.find(
    (c) => c.slug === trimmed || c.id === trimmed
  );
  if (exact) {
    return { car: exact, autoOpenModal };
  }

  const fuzzy = BYD_CARS.find(
    (c) =>
      normalizeKey(c.slug) === normalized ||
      normalizeKey(c.name) === normalized ||
      normalizeKey(c.name.replace('BYD ', '')) === normalized
  );

  return { car: fuzzy || null, autoOpenModal };
}

export function buildCarDirectUrl(slug: string): string {
  return `${SELLER.siteUrl}/?modelo=${encodeURIComponent(slug)}`;
}

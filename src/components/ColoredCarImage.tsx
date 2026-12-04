import { useEffect, useState } from 'react';
import type { CarPaintProfile } from '../data/cars';

interface ColoredCarImageProps {
  src: string;
  alt: string;
  colorHex: string;
  isDefaultColor: boolean;
  paintProfile: CarPaintProfile;
  className?: string;
  loading?: 'lazy' | 'eager';
}

const recolorCache = new Map<string, string>();

function clamp(v: number, min = 0, max = 1): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean,
    16
  );
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return [h, s, max];
}

function rgbToHslL(r: number, g: number, b: number): number {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  return (max + min) / 2;
}

function hueDistance(a: number, b: number): number {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

function isInsideWheelBox(
  nx: number,
  ny: number,
  boxes?: [number, number, number, number][]
): boolean {
  if (!boxes) return false;
  for (const [cx, cy, rx, ry] of boxes) {
    const dx = (nx - cx) / rx;
    const dy = (ny - cy) / ry;
    if (dx * dx + dy * dy <= 1) return true;
  }
  return false;
}

function recolorAutomotiveCanvas(
  img: HTMLImageElement,
  colorHex: string,
  profile: CarPaintProfile
): string {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return img.src;

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  const [tr, tg, tb] = hexToRgb(colorHex);
  const targetL = rgbToHslL(tr, tg, tb);
  const [, targetS] = rgbToHsv(tr, tg, tb);

  const isTargetBlack = targetL < 0.16;
  const isTargetWhite = targetL > 0.85 && targetS < 0.15;

  const baseHue = profile.baseHue ?? 200;
  const hueRange = profile.hueRange ?? 45;
  const minSat = profile.minSat ?? 0.2;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 230) continue; // skip transparent background & soft ground shadow

    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    const pxIdx = i / 4;
    const x = pxIdx % w;
    const y = (pxIdx - x) / w;
    const nx = x / w;
    const ny = y / h;

    // Skip ground shadow below the car
    if (ny > 0.82 && lum < 0.36) continue;

    // Protect red taillights / reflectors & bright blue DRL accents
    if (r > 125 && r - g > 42 && r - b > 42) continue;
    if (profile.mode !== 'chromatic' && b > 170 && b - r > 52 && lum > 0.42) continue;

    // Protect wheel rims & tires in neutral modes
    if (isInsideWheelBox(nx, ny, profile.wheelBoxes)) continue;

    const [hsvH, hsvS] = rgbToHsv(r, g, b);

    let mask = 0;
    let shade = 0.5;

    if (profile.mode === 'chromatic') {
      const hDist = hueDistance(hsvH, baseHue);
      const hueWeight = 1 - smoothstep(hueRange * 0.6, hueRange, hDist);
      const satWeight = smoothstep(minSat * 0.65, minSat, hsvS);
      mask = hueWeight * satWeight;
      shade = clamp(lum / 0.54, 0.12, 1.35);
    } else if (profile.mode === 'light-neutral') {
      const lumWeight = smoothstep(0.36, 0.56, lum);
      const neutralWeight = 1 - smoothstep(0.18, 0.34, hsvS);
      // Softly protect bright windshield sky reflections near top center
      const glassGuard = ny < 0.34 && nx > 0.28 && nx < 0.78 && lum < 0.64 ? 0.25 : 1;
      mask = lumWeight * neutralWeight * glassGuard;
      shade = clamp((lum - 0.26) / 0.6, 0.14, 1.3);
    } else {
      // dark-neutral (e.g. Tan, Han, Sealion 7)
      const bodyBand = smoothstep(0.08, 0.17, lum) * (1 - smoothstep(0.72, 0.88, lum));
      const neutralWeight = 1 - smoothstep(0.2, 0.38, hsvS);
      // Protect dark cabin glass & lower tire/grille blacks
      const glassGuard = ny < 0.37 && nx > 0.28 && nx < 0.82 && lum < 0.42 ? 0.2 : 1;
      const lowerTrimGuard = ny > 0.72 && lum < 0.18 ? 0.25 : 1;
      mask = bodyBand * neutralWeight * glassGuard * lowerTrimGuard;
      shade = clamp((lum - 0.06) / 0.38, 0.18, 1.32);
    }

    if (mask < 0.02) continue;

    // Metallic automotive clearcoat shading curve
    let nr: number;
    let ng: number;
    let nb: number;

    if (isTargetBlack) {
      const darkCurve = Math.pow(shade, 1.35) * 0.48;
      const spec = Math.pow(clamp(shade - 0.82, 0, 1), 1.4) * 145;
      nr = tr * darkCurve + spec + 10;
      ng = tg * darkCurve + spec + 12;
      nb = tb * darkCurve + spec + 16;
    } else if (isTargetWhite) {
      const whiteCurve = 0.54 + shade * 0.46;
      const spec = Math.pow(clamp(shade - 0.85, 0, 1), 1.5) * 45;
      nr = tr * whiteCurve + spec;
      ng = tg * whiteCurve + spec;
      nb = tb * whiteCurve + spec;
    } else {
      const baseCurve = 0.22 + shade * 0.88;
      const spec = Math.pow(clamp(shade - 0.84, 0, 1), 1.5) * 120;
      nr = tr * baseCurve + spec;
      ng = tg * baseCurve + spec;
      nb = tb * baseCurve + spec;
    }

    data[i] = Math.round(clamp(r * (1 - mask) + nr * mask, 0, 255));
    data[i + 1] = Math.round(clamp(g * (1 - mask) + ng * mask, 0, 255));
    data[i + 2] = Math.round(clamp(b * (1 - mask) + nb * mask, 0, 255));
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL('image/png');
}

export function ColoredCarImage({
  src,
  alt,
  colorHex,
  isDefaultColor,
  paintProfile,
  className = '',
  loading = 'lazy',
}: ColoredCarImageProps) {
  const cacheKey = `${src}::${colorHex}`;
  const [renderedSrc, setRenderedSrc] = useState<string>(() => {
    if (isDefaultColor) return src;
    return recolorCache.get(cacheKey) || src;
  });

  useEffect(() => {
    if (isDefaultColor) {
      setRenderedSrc(src);
      return;
    }

    const cached = recolorCache.get(cacheKey);
    if (cached) {
      setRenderedSrc(cached);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const dataUrl = recolorAutomotiveCanvas(img, colorHex, paintProfile);
        recolorCache.set(cacheKey, dataUrl);
        if (!cancelled) {
          setRenderedSrc(dataUrl);
        }
      } catch {
        if (!cancelled) setRenderedSrc(src);
      }
    };
    img.onerror = () => {
      if (!cancelled) setRenderedSrc(src);
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src, colorHex, isDefaultColor, cacheKey, paintProfile]);

  return (
    <img
      src={renderedSrc}
      alt={alt}
      loading={loading}
      className={`${className} transition-opacity duration-200`}
    />
  );
}

/**
 * Photos of the owner, in src/assets/ and stripped of location and camera metadata.
 * Empty until the owner supplies them; each caption needs their approval.
 */
import type { Locale } from '../lib/routes';

export interface Portrait {
  file: ImageMetadata;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
}

export const portraits: Portrait[] = [];

/**
 * Photos of the owner, in src/assets/ and stripped of location and camera metadata.
 * Empty until the owner supplies them; each caption needs their approval.
 */
export interface Portrait {
  file: ImageMetadata;
  alt: string;
  caption?: string;
}

export const portraits: Portrait[] = [];

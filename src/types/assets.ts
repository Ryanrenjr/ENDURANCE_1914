export interface VisualAsset {
  id: string;
  category: 'cinematic' | 'historical' | 'satellite' | 'geography';
  src?: string;
  mobileSrc?: string;
  srcSet?: string;
  alt: string;
  author: string;
  collection?: string;
  date: string;
  sourceUrl?: string;
  license: string;
  licenseUrl?: string;
  title?: string;
  publicationStatus?: 'external-only' | 'display';
  authenticity: string;
  verification: 'verified' | 'placeholder' | 'unverified';
  width?: number;
  height?: number;
}

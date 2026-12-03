export type Currency = 'KWD';

export type Variant = {
  id: string;
  name: string;      // color / finish name
  hex: string;       // primary swatch
  hex2?: string;     // secondary for gradient
  ring?: string;     // ring/accent color
  image?: string;    // official product shot in this finish, under /img/products/<product>/
};

export type StorageOption = { size: string; delta: number };

export type Spec = { label: string; value: string; group?: string };

export type ProductMedia = {
  bg: string;        // background color for hero panel
  fg: string;        // foreground for phone/device silhouette
  accent?: string;   // accent color
  brand?: 'apple' | 'samsung' | 'google' | 'nothing' | 'oneplus' | 'xiaomi' | 'honor' | 'generic';
  image?: string;    // main product shot (first finish), path under /img/products/
};

export type RichBlock =
  | { kind: 'hero'; eyebrow: string; title: string; sub: string; palette: string[]; artwork: 'aurora' | 'grid' | 'orbit' | 'wave' | 'monolith' | 'prism'; image?: string }
  | { kind: 'sticky'; steps: { title: string; body: string; image?: string }[]; anchorLabel: string; palette: string[] }
  | { kind: 'parallax'; title: string; caption: string; palette: string[]; layers: string[]; image?: string; eyebrow?: string }
  | { kind: 'feature'; eyebrow: string; title: string; body: string; stat?: { value: string; label: string }; palette: string[] }
  | { kind: 'compare'; title: string; rows: { label: string; ours: string; theirs: string }[]; palette: string[] }
  | { kind: 'video'; caption: string; runtime: string; palette: string[]; image?: string }
  | { kind: 'variantShow'; title: string; palette: string[] }
  | { kind: 'quote'; text: string; author: string; palette: string[] };

export type Product = {
  id: string;
  familyId: string;
  shopId: string;
  brand: string;
  name: string;         // "iPhone 17 Pro Max"
  tagline: string;      // short editorial hook
  price: number;        // in KWD
  compareAt?: number;
  currency: Currency;
  rating: number;
  reviewCount: number;
  colors: Variant[];
  storage: StorageOption[];
  specs: Spec[];
  media: ProductMedia;
  rich: RichBlock[];    // rich content for detail page
  badges?: string[];    // "New", "Editor's Pick", etc
  category: string;
  inStock: boolean;
  deliveryDays: number;
};

export type Family = {
  id: string;
  brand: string;
  name: string;         // "iPhone 17"
  tagline: string;
  heroPalette: string[];
  heroArtwork: 'aurora' | 'grid' | 'orbit' | 'wave' | 'monolith' | 'prism';
  productIds: string[];
  rich: RichBlock[];
  eyebrow: string;
};

export type Shop = {
  id: string;
  name: string;
  location: string;
  /** Founding year. Only set where it is sourced; omitted otherwise. */
  established?: number;
  rating: number;
  reviewCount: number;
  tagline: string;
  palette: [string, string]; // [bg, fg]
  categories: string[];
  productIds: string[];
  story: string;
  verified: boolean;
  heroImage?: string;         // real photo backdrop
  /** Fixed fulfilment SLA in days. Iteration 1: no live tracking — the buyer
   *  is shown "Delivery within N days" per shop, not a live driver position. */
  deliveryDays: number;
};

export type Category = {
  id: string;
  name: string;
  count: number;
  accent: string;
};

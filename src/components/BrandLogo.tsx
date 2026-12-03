import { brandKey } from '../lib/brand';

/**
 * BrandLogo — renders a scraped SVG brand mark via CSS mask so it inherits
 * currentColor (easily tinted white on dark, dark on light).
 * Uses the local /img/brands/<key>.svg — no external network.
 */
export function BrandLogo({ brand, className = '', style }: { brand: string; className?: string; style?: React.CSSProperties }) {
  const key = brandKey(brand);
  const url = `/img/brands/${key}.svg`;
  return (
    <span
      role="img"
      aria-label={brand}
      className={className}
      style={{
        display: 'inline-block',
        backgroundColor: 'currentColor',
        WebkitMaskImage: `url(${url})`,
        maskImage: `url(${url})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        ...style,
      }}
    />
  );
}

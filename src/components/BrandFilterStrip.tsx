import { BrandLogo } from './BrandLogo';

/**
 * Always-visible brand filter — horizontal scroll of tinted logo tiles.
 * Tap to toggle. Active state shows a filled ink background with white logo.
 */
export function BrandFilterStrip({
  brands,
  active,
  onToggle,
  label = 'Brands',
}: {
  brands: string[];
  active: string[];
  onToggle: (brand: string) => void;
  label?: string;
}) {
  return (
    <section className="pt-3 pb-2 bg-white border-b border-gray-100">
      <div className="px-4 flex items-baseline justify-between mb-2">
        <div className="text-xs text-gray-500 font-semibold">{label}</div>
        {active.length > 0 && (
          <button onClick={() => active.forEach(onToggle)} className="text-[11px] text-primary font-semibold">Clear</button>
        )}
      </div>
      <div className="flex overflow-x-auto no-scrollbar px-4 gap-2 scroll-touch">
        {brands.map(b => {
          const on = active.includes(b);
          return (
            <button
              key={b}
              onClick={() => onToggle(b)}
              className={`shrink-0 h-11 w-20 rounded-2xl flex items-center justify-center transition-colors border ${
                on
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-gray-50 text-gray-900 border-gray-100 active:bg-gray-100'
              }`}
              aria-label={b}
              aria-pressed={on}
            >
              <BrandLogo brand={b} className="h-4 w-14" style={{ color: on ? '#ffffff' : '#021442' }} />
            </button>
          );
        })}
      </div>
    </section>
  );
}

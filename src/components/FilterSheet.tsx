import { useEffect, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { brands as ALL_BRANDS } from '../data/products';

export type Filters = {
  brands: string[];
  colors: string[];
  storages: string[];
  priceMin: number;
  priceMax: number;
  inStock: boolean;
  sort: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating';
};

export const defaultFilters = (min: number, max: number): Filters => ({
  brands: [],
  colors: [],
  storages: [],
  priceMin: min,
  priceMax: max,
  inStock: false,
  sort: 'featured',
});

const COLOR_OPTIONS = [
  { name: 'Black', hex: '#1a1614' },
  { name: 'White', hex: '#efe9de' },
  { name: 'Titanium', hex: '#c6a37a' },
  { name: 'Blue', hex: '#465a6b' },
  { name: 'Green', hex: '#3d5a4a' },
  { name: 'Violet', hex: '#6b5a7a' },
];
const STORAGE_OPTIONS = ['128GB', '256GB', '512GB', '1TB', '2TB'];

function Panel({ filters, setFilters, min, max, count }: {
  filters: Filters;
  setFilters: (f: Filters) => void;
  min: number; max: number;
  count: number;
}) {
  const toggle = <K extends 'brands' | 'colors' | 'storages'>(key: K, v: string) => {
    const list = filters[key];
    setFilters({ ...filters, [key]: list.includes(v) ? list.filter(x => x !== v) : [...list, v] });
  };

  return (
    <div className="space-y-6">
      <FilterGroup title="Brand">
        <div className="flex flex-wrap gap-2">
          {ALL_BRANDS.map(b => (
            <button
              key={b}
              onClick={() => toggle('brands', b)}
              className={`px-4 h-9 rounded-full text-xs font-semibold transition-colors ${
                filters.brands.includes(b)
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-900 active:bg-gray-200'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price range">
        <PriceSlider
          min={min}
          max={max}
          valueMin={filters.priceMin}
          valueMax={filters.priceMax}
          onChange={(mn: number, mx: number) => setFilters({ ...filters, priceMin: mn, priceMax: mx })}
        />
      </FilterGroup>

      <FilterGroup title="Color">
        <div className="grid grid-cols-3 gap-2">
          {COLOR_OPTIONS.map(c => {
            const on = filters.colors.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggle('colors', c.name)}
                className={`flex items-center gap-2 h-11 px-3 rounded-xl transition-colors ${
                  on ? 'bg-primary/10 border-2 border-primary' : 'bg-gray-100 border-2 border-transparent active:bg-gray-200'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: c.hex,
                    boxShadow: `inset 0 0 0 1px rgba(0,0,0,0.15)`,
                  }}
                />
                <span className={`text-xs ${on ? 'text-primary font-bold' : 'text-gray-900 font-medium'}`}>{c.name}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Storage">
        <div className="flex flex-wrap gap-2">
          {STORAGE_OPTIONS.map(s => (
            <button
              key={s}
              onClick={() => toggle('storages', s)}
              className={`tabular px-4 h-9 rounded-full text-xs font-semibold transition-colors ${
                filters.storages.includes(s) ? 'bg-primary text-white' : 'bg-gray-100 text-gray-900 active:bg-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <label className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 cursor-pointer">
          <div>
            <div className="text-sm font-semibold text-gray-900">Only show in stock</div>
            <div className="text-xs text-gray-500">Hide items not available today</div>
          </div>
          <span className={`relative w-11 h-6 rounded-full transition-colors ${filters.inStock ? 'bg-primary' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${filters.inStock ? 'left-5' : 'left-0.5'}`} />
          </span>
          <input type="checkbox" className="sr-only" checked={filters.inStock} onChange={(e) => setFilters({ ...filters, inStock: e.target.checked })} />
        </label>
      </FilterGroup>

      <div className="pt-2 text-xs text-gray-500">
        Showing <span className="tabular font-bold text-gray-900">{count}</span> results
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-gray-900 mb-3">{title}</h3>
      {children}
    </div>
  );
}

function PriceSlider({ min, max, valueMin, valueMax, onChange }: any) {
  const range = max - min;
  const startPct = ((valueMin - min) / range) * 100;
  const endPct = ((valueMax - min) / range) * 100;

  return (
    <div className="p-4 rounded-2xl bg-gray-50">
      <div className="flex items-baseline justify-between text-sm tabular mb-4">
        <span className="font-bold">{valueMin.toFixed(0)} KD</span>
        <span className="text-gray-500 text-xs">to</span>
        <span className="font-bold">{valueMax.toFixed(0)} KD</span>
      </div>
      <div className="relative h-6 flex items-center">
        <div className="absolute inset-x-0 h-1 bg-gray-200 rounded-full" />
        <div className="absolute h-1 bg-primary rounded-full" style={{ left: `${startPct}%`, right: `${100 - endPct}%` }} />
        <input
          type="range" min={min} max={max} value={valueMin}
          onChange={(e) => onChange(Math.min(+e.target.value, valueMax - 5), valueMax)}
          className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:shadow"
        />
        <input
          type="range" min={min} max={max} value={valueMax}
          onChange={(e) => onChange(valueMin, Math.max(+e.target.value, valueMin + 5))}
          className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:shadow"
        />
      </div>
    </div>
  );
}

/* Panel export retained for any legacy callers */
export const FilterPanel = Panel;

export function FilterSheet({ open, onClose, filters, setFilters, min, max, count }: {
  open: boolean; onClose: () => void;
  filters: Filters; setFilters: (f: Filters) => void;
  min: number; max: number; count: number;
}) {
  useEffect(() => {
    if (open) { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }
  }, [open]);

  const clear = () => setFilters(defaultFilters(min, max));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-gray-900/50"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="absolute bottom-0 inset-x-0 max-h-[92vh] bg-white rounded-t-3xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="pt-2 pb-1 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-gray-300" />
            </div>
            <div className="px-5 pt-2 pb-3 flex items-center justify-between">
              <div className="fraunces-tight text-2xl font-black">Filters</div>
              <button onClick={clear} className="text-sm text-primary font-semibold active:opacity-60">Reset</button>
            </div>
            <div className="px-5 overflow-y-auto flex-1 scroll-touch pb-4">
              <Panel filters={filters} setFilters={setFilters} min={min} max={max} count={count} />
            </div>
            <div className="p-4 border-t border-gray-100 bg-white" style={{ paddingBottom: `max(env(safe-area-inset-bottom), 16px)` }}>
              <button onClick={onClose} className="w-full h-12 bg-primary text-white rounded-full font-bold text-sm active:bg-primary-700 transition-colors">
                Show {count} results
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useMemo, useRef, useState } from 'react';
import { Link } from '../lib/router';
import { getShop, getProductsByShop, shops, priceRange } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PhoneArt } from '../components/PhoneArt';
import { BrandFilterStrip } from '../components/BrandFilterStrip';
import { FilterSheet, defaultFilters, Filters } from '../components/FilterSheet';
import { motion, useScroll, useTransform } from 'framer-motion';

const COLOR_ALIAS: Record<string, string[]> = {
  Black: ['black', 'obsidian', 'midnight', 'eclipse', 'lunar'],
  White: ['white', 'porcelain', 'starlight', 'arctic', 'silver'],
  Titanium: ['titanium', 'desert', 'sand'],
  Blue: ['blue', 'bay', 'ocean', 'breeze', 'moonstone'],
  Green: ['jade', 'sage', 'green'],
  Violet: ['violet', 'purple'],
};

export function ShopPage({ id }: { id: string }) {
  const shop = getShop(id);
  if (!shop) return <div className="pt-32 px-6 text-center text-gray-500">Shop not found.</div>;
  const shopProducts = getProductsByShop(shop.id);
  const shopBrands = Array.from(new Set(shopProducts.map(p => p.brand)));

  // Filtration state, mirroring Category page
  const [filters, setFilters] = useState<Filters>(defaultFilters(priceRange[0], priceRange[1]));
  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = shopProducts;
    if (filters.brands.length) list = list.filter(p => filters.brands.includes(p.brand));
    if (filters.inStock) list = list.filter(p => p.inStock);
    list = list.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);
    if (filters.colors.length) {
      list = list.filter(p =>
        p.colors.some(c => {
          const nameLc = c.name.toLowerCase();
          return filters.colors.some(sel => COLOR_ALIAS[sel]?.some(k => nameLc.includes(k)));
        })
      );
    }
    if (filters.storages.length) {
      list = list.filter(p => p.storage.some(s => filters.storages.includes(s.size)));
    }
    switch (filters.sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'newest': list = [...list].sort((a, b) => (b.badges?.includes('New') ? 1 : 0) - (a.badges?.includes('New') ? 1 : 0)); break;
    }
    return list;
  }, [filters, shopProducts]);

  const activeFilterCount = filters.colors.length + filters.storages.length + (filters.inStock ? 1 : 0);
  const toggleBrand = (b: string) =>
    setFilters({ ...filters, brands: filters.brands.includes(b) ? filters.brands.filter(x => x !== b) : [...filters.brands, b] });

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <div>
      {/* Themed hero — real photo backdrop */}
      <section
        ref={ref}
        className="relative min-h-[62svh] flex items-end overflow-hidden"
        style={{ backgroundColor: shop.palette[0], color: shop.palette[1] }}
      >
        {shop.heroImage ? (
          <motion.div style={{ scale }} className="absolute inset-0">
            <img src={shop.heroImage} alt="" className="w-full h-full object-cover" />
          </motion.div>
        ) : (
          <motion.div style={{ scale }} className="absolute inset-0 opacity-30">
            <PhoneArt bg={shop.palette[0]} fg={shop.palette[1]} variant="grid" className="w-full h-full" />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <motion.div style={{ y, opacity }} className="relative z-10 w-full px-5 pt-24 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-semibold mb-4 opacity-90">
            {shop.verified && (
              <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-md rounded-full px-2.5 py-1">
                <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor"><path d="M8 0l1.9 1.5 2.4-0.4 0.4 2.4L14.5 5 13 6.9l1.5 2L12.7 10.5l-0.4 2.4-2.4-0.4L8 14l-1.9-1.5-2.4 0.4-0.4-2.4L1.5 9 3 6.9 1.5 5l1.8-1.5 0.4-2.4 2.4 0.4z" /></svg>
                Verified
              </span>
            )}
            <span className="opacity-80">{shop.established ? `Est. ${shop.established}` : `Delivery in ${shop.deliveryDays} day${shop.deliveryDays === 1 ? '' : 's'}`}</span>
          </div>
          <h1 className="fraunces-tight font-black leading-[0.88] tracking-tightest text-[clamp(3rem,13vw,5.5rem)] text-white">
            {shop.name}
          </h1>
          <p className="mt-3 text-sm max-w-[38ch] text-white/90 leading-snug">{shop.tagline}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-white/80">
            <span className="tabular">★ {shop.rating}</span>
            <span>·</span>
            <span className="tabular">{shop.reviewCount.toLocaleString()} reviews</span>
            <span>·</span>
            <span>{shop.location}</span>
          </div>
          <div className="mt-5 flex gap-2">
            <button className="h-10 px-4 rounded-full bg-white text-gray-900 text-sm font-semibold active:scale-[0.98] transition-transform">Follow</button>
            <button className="h-10 px-4 rounded-full border border-white/40 text-white text-sm font-semibold active:bg-white/10 transition">Message</button>
          </div>
        </motion.div>
      </section>

      {/* Categories carried — as chips */}
      <section className="pt-4 pb-2 bg-white border-b border-gray-100">
        <div className="px-4 flex items-baseline justify-between mb-2">
          <div className="text-xs text-gray-500 font-semibold">Categories carried</div>
        </div>
        <div className="flex gap-2 flex-wrap px-4">
          {shop.categories.map(c => <span key={c} className="chip">{c}</span>)}
        </div>
      </section>

      {/* Brand filter strip — always visible with logos */}
      <BrandFilterStrip brands={shopBrands} active={filters.brands} onToggle={toggleBrand} label="Brands stocked" />

      {/* Sticky filter/sort bar */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSheetOpen(true)}
            className="shrink-0 flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-gray-200 bg-white text-xs font-semibold active:bg-gray-50 transition-colors"
          >
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M2 4h12M4 8h8M6 12h4" strokeLinecap="round" />
            </svg>
            Filter
            {activeFilterCount > 0 && (
              <span className="tabular bg-primary text-white rounded-full px-1.5 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] ml-0.5">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="shrink-0 relative">
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value as any })}
              className="h-9 pl-3.5 pr-8 rounded-full border border-gray-200 bg-white text-xs font-semibold appearance-none focus:outline-none focus:border-primary cursor-pointer"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M2 4l4 4 4-4%27 stroke=%27%23021442%27 stroke-width=%271.5%27 fill=%27none%27 stroke-linecap=%27round%27/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Sort: Price, low to high</option>
              <option value="price-desc">Sort: Price, high to low</option>
              <option value="rating">Sort: Highest rated</option>
            </select>
          </div>

          <div className="flex-1" />
          <div className="text-xs text-gray-500 tabular shrink-0">{filtered.length} results</div>
        </div>
      </div>

      {/* Products grid */}
      <section className="px-4 pt-4 pb-8 bg-gray-50">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <div className="fraunces-tight text-xl font-bold mb-2">No matches</div>
            <p className="text-sm text-gray-500 mb-5">Try clearing a filter</p>
            <button onClick={() => setFilters(defaultFilters(priceRange[0], priceRange[1]))} className="btn-primary">Reset filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
          </div>
        )}
      </section>

      {/* Shop story */}
      <section className="mx-4 my-6 p-5 rounded-2xl bg-white border border-gray-100">
        <div className="text-xs text-primary font-semibold mb-2">The story</div>
        <p className="text-sm text-gray-900 leading-relaxed">{shop.story}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            shop.established
              ? [(new Date().getFullYear() - shop.established) + ' yrs', 'In business']
              : [shop.deliveryDays + (shop.deliveryDays === 1 ? ' day' : ' days'), 'Delivery'],
            [shop.reviewCount.toLocaleString(), 'Verified reviews'],
            ['★ ' + shop.rating, 'Buyer rating'],
            [shop.categories.length + '', 'Categories'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl bg-gray-50 border border-gray-100 p-3">
              <div className="text-lg font-bold text-gray-900 tabular">{v}</div>
              <div className="text-[11px] text-gray-500 mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Other shops */}
      <section className="pb-8">
        <div className="px-4 flex items-baseline justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Other shops</h2>
          <Link to="/shops" className="text-xs text-primary font-semibold">All shops</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-4">
          {shops.filter(s => s.id !== shop.id).map(s => (
            <Link to={`/s/${s.id}`} key={s.id} className="shrink-0 w-[56%] max-w-[220px] active:scale-[0.98] transition-transform">
              <div className="rounded-2xl aspect-[5/4] p-4 flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: s.palette[0], color: s.palette[1] }}>
                {s.heroImage && <img src={s.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
                <div className="relative text-[11px] font-semibold text-white/90">{s.established ? `Est. ${s.established}` : `Delivery in ${s.deliveryDays} day${s.deliveryDays === 1 ? '' : 's'}`}</div>
                <div className="relative">
                  <div className="fraunces-tight text-xl font-black leading-none text-white">{s.name}</div>
                  <div className="text-[11px] text-white/80 mt-1">{s.location}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FilterSheet open={sheetOpen} onClose={() => setSheetOpen(false)} filters={filters} setFilters={setFilters} min={priceRange[0]} max={priceRange[1]} count={filtered.length} />
    </div>
  );
}

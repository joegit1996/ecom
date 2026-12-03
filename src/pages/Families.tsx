import { useMemo, useState } from 'react';
import { Link } from '../lib/router';
import { families, categories, getProductsByFamily } from '../data/products';
import { PhoneArt } from '../components/PhoneArt';
import { brandKey } from '../lib/brand';
import { formatKWD } from '../lib/cart';
import { motion } from 'framer-motion';

export function FamiliesPage() {
  // In real life families would span many categories. For now all our families
  // are phone families. The category filter still previews the interaction.
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Only families with at least one product in the selected category
  const filtered = useMemo(() => {
    if (activeCategory === 'all') return families;
    return families.filter(f => getProductsByFamily(f.id).some(p => p.category === activeCategory));
  }, [activeCategory]);

  return (
    <div className="pt-14 pb-16 bg-white min-h-screen">
      {/* Header */}
      <div className="px-4 pt-3 pb-4">
        <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
          <Link to="/" className="active:text-primary">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">Product families</span>
        </nav>
        <div className="flex items-baseline justify-between">
          <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Product families</h1>
          <div className="text-xs text-gray-500 tabular">{filtered.length} families</div>
        </div>
        <p className="mt-2 text-sm text-gray-500 max-w-[42ch]">
          Every family is a line-up of related models. Choose a category to filter, then explore each family in depth.
        </p>
      </div>

      {/* Category carousel selector */}
      <div className="border-b border-gray-100">
        <div className="flex overflow-x-auto no-scrollbar px-4 gap-2 pb-3 scroll-touch">
          <FilterChip label="All families" active={activeCategory === 'all'} onClick={() => setActiveCategory('all')} count={families.length} />
          {categories.map(c => {
            const count = families.filter(f => getProductsByFamily(f.id).some(p => p.category === c.id)).length;
            if (count === 0) return null;
            return (
              <FilterChip
                key={c.id}
                label={c.name}
                active={activeCategory === c.id}
                onClick={() => setActiveCategory(c.id)}
                count={count}
              />
            );
          })}
        </div>
      </div>

      {/* Families grid */}
      <div className="px-4 pt-4">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">🔎</div>
            <div className="fraunces-tight text-xl font-bold text-gray-900 mb-2">No families here yet</div>
            <p className="text-sm text-gray-500">Try another category</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((f, i) => <FamilyCard key={f.id} family={f} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({ label, active, onClick, count }: any) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 h-9 pl-3.5 pr-3 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
        active ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-700 border border-gray-100 active:bg-gray-100'
      }`}
    >
      {label}
      <span className={`tabular text-[10px] px-1.5 rounded-full ${active ? 'bg-white/20' : 'bg-white text-gray-500'}`}>{count}</span>
    </button>
  );
}

function FamilyCard({ family, index }: any) {
  const familyProducts = getProductsByFamily(family.id);
  const firstImage = familyProducts[0]?.media.image;
  const prices = familyProducts.map((p: any) => p.price);
  const priceMin = prices.length ? Math.min(...prices) : 0;
  const priceMax = prices.length ? Math.max(...prices) : 0;
  const avgRating = familyProducts.length ? (familyProducts.reduce((s: number, p: any) => s + p.rating, 0) / familyProducts.length).toFixed(1) : '0.0';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.25, 1, 0.5, 1] }}
    >
      <Link to={`/f/${family.id}`} className="block active:scale-[0.99] transition-transform">
        <div className="rounded-2xl overflow-hidden bg-white border border-gray-100">
          <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: family.heroPalette[0], color: family.heroPalette[2] || '#ffffff' }}>
            <PhoneArt bg={family.heroPalette[0]} fg={family.heroPalette[1]} accent="#0062FF" brand={brandKey(family.brand)} image={firstImage} alt={family.name} variant={family.heroArtwork} className="w-full h-full" />
            <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            <div className="absolute inset-0 p-4 flex flex-col justify-end z-10">
              <div className="text-[11px] font-semibold opacity-85 mb-1">{family.brand}</div>
              <div className="fraunces-tight text-2xl font-black leading-none tracking-tight">{family.name}</div>
              <div className="text-xs mt-1.5 opacity-85 max-w-[36ch] leading-snug">{family.tagline}</div>
            </div>
          </div>
          <div className="p-4 flex items-center gap-4 text-xs">
            <div>
              <div className="text-gray-500">Models</div>
              <div className="tabular font-bold text-gray-900 text-sm mt-0.5">{familyProducts.length}</div>
            </div>
            <div className="h-8 w-px bg-gray-100" />
            <div className="flex-1">
              <div className="text-gray-500">Price</div>
              <div className="tabular font-bold text-gray-900 text-sm mt-0.5">
                {formatKWD(priceMin)}
                {priceMin !== priceMax && <span className="text-gray-500 font-normal"> – {formatKWD(priceMax)}</span>}
              </div>
            </div>
            <div className="h-8 w-px bg-gray-100" />
            <div>
              <div className="text-gray-500">Rating</div>
              <div className="tabular font-bold text-gray-900 text-sm mt-0.5"><span className="text-warning-500">★</span> {avgRating}</div>
            </div>
            <svg viewBox="0 0 16 16" className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

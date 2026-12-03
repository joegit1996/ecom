import { Link } from '../lib/router';
import { getFamily, getProductsByFamily, getProduct } from '../data/products';
import { RichSection } from '../components/RichContent';
import { PhoneArt } from '../components/PhoneArt';
import { brandKey } from '../lib/brand';
import { BrandLogo } from '../components/BrandLogo';
import { formatKWD } from '../lib/cart';
import { motion } from 'framer-motion';

export function FamilyPage({ id }: { id: string }) {
  const family = getFamily(id);
  if (!family) return <div className="pt-32 px-6 text-center text-gray-500">Family not found.</div>;
  const products = getProductsByFamily(family.id);
  const brand = brandKey(family.brand);
  const heroImage = getProduct(family.productIds[0])?.media.image;
  // Every finish across the family, once each, with its official shot.
  const familyColors = products.flatMap(p => p.colors).filter((c, i, all) => all.findIndex(o => o.name === c.name) === i);
  const heroBlock = family.rich.find(b => b.kind === 'hero');
  const otherBlocks = family.rich.filter(b => b.kind !== 'hero');
  const priceMin = products.length ? Math.min(...products.map(p => p.price)) : 0;
  const priceMax = products.length ? Math.max(...products.map(p => p.price)) : 0;
  const avgRating = products.length ? (products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1) : '0.0';

  return (
    <div className="bg-white">
      {/* Hero — always first */}
      {heroBlock && (
        <RichSection
          block={heroBlock}
          media={{ bg: family.heroPalette[0], fg: family.heroPalette[1], brand, image: heroImage }}
        />
      )}

      {/* Quick facts strip */}
      <section className="border-b border-gray-100 py-4">
        <div className="px-4 grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="fraunces-tight text-xl font-black text-gray-900 tabular">{products.length}</div>
            <div className="text-[10px] text-gray-500 mt-0.5">Model{products.length === 1 ? '' : 's'}</div>
          </div>
          <div className="border-x border-gray-100">
            <div className="fraunces-tight text-xl font-black text-gray-900 tabular">
              {formatKWD(priceMin)}{priceMin !== priceMax ? '+' : ''}
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Starting price</div>
          </div>
          <div>
            <div className="fraunces-tight text-xl font-black text-gray-900 tabular">
              <span className="text-warning-500">★</span> {avgRating}
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Avg rating</div>
          </div>
        </div>
      </section>

      {/* Line-up — products first, above the story */}
      <section className="px-4 py-6">
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <div className="text-xs text-primary font-semibold">Choose your model</div>
            <h2 className="text-lg font-bold text-gray-900">The {family.name} line-up</h2>
          </div>
          <div className="text-xs text-gray-500 tabular">{products.length} model{products.length === 1 ? '' : 's'}</div>
        </div>
        <div className="space-y-2.5">
          {products.map(p => (
            <Link key={p.id} to={`/p/${p.id}`} className="block active:scale-[0.99] transition-transform">
              <div className="rounded-2xl border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-[104px_1fr]">
                  <div className="aspect-square overflow-hidden" style={{ backgroundColor: p.media.bg }}>
                    <PhoneArt bg={p.media.bg} fg={p.media.fg} accent={p.media.accent} image={p.media.image} brand={brand} variant="monolith" className="w-full h-full" />
                  </div>
                  <div className="px-3.5 py-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] text-gray-500 font-medium">{p.brand}</div>
                          <div className="text-sm font-bold text-gray-900 leading-tight truncate">{p.name}</div>
                        </div>
                        <div className="flex items-center gap-0.5 text-[11px] text-gray-500 tabular shrink-0">
                          <span className="text-warning-500">★</span>{p.rating.toFixed(1)}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{p.tagline}</p>
                      <div className="mt-1.5 flex items-center gap-1">
                        {p.colors.slice(0, 4).map(c => <span key={c.id} className="w-3 h-3 rounded-full" style={{ background: c.hex, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.12)' }} />)}
                        {p.colors.length > 4 && <span className="text-[10px] text-gray-400 ml-0.5">+{p.colors.length - 4}</span>}
                      </div>
                    </div>
                    <div className="flex items-end justify-between mt-2">
                      <div className="tabular text-sm text-gray-900">
                        <span className="text-xs text-gray-500">from </span>
                        <span className="font-bold">{formatKWD(p.price)}</span>
                      </div>
                      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Compare CTA */}
      <section className="px-4 pb-2">
        <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4 flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900">Not sure which model?</div>
            <div className="text-xs text-gray-500 mt-0.5">Compare all specs side-by-side</div>
          </div>
          <button className="h-10 px-4 rounded-full bg-primary text-white text-xs font-semibold active:bg-primary-700 transition-colors">Compare</button>
        </div>
      </section>

      {/* The story — other rich blocks after the products */}
      {otherBlocks.length > 0 && (
        <section className="pt-8">
          <div className="px-4 mb-1">
            <div className="text-xs text-primary font-semibold">The story</div>
            <h2 className="text-lg font-bold text-gray-900">Inside {family.name}</h2>
          </div>
          {otherBlocks.map((block, i) => (
            <RichSection
              key={i}
              block={block}
              media={{ bg: family.heroPalette[0], fg: family.heroPalette[1], brand, image: heroImage }}
              colors={familyColors}
            />
          ))}
        </section>
      )}

      {/* Explore more */}
      <section className="px-4 py-8 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center">
            <BrandLogo brand={family.brand} className="h-4 w-8" style={{ color: '#021442' }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500">More from</div>
            <div className="text-sm font-bold text-gray-900">{family.brand}</div>
          </div>
          <Link to={`/brand/${family.brand.toLowerCase()}`} className="h-10 px-4 rounded-full border border-gray-200 text-xs font-semibold active:bg-gray-50 transition-colors flex items-center">
            Visit brand
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Link } from '../lib/router';
import { PhoneArt, PACKSHOT_BG, isPackshot } from '../components/PhoneArt';
import { ProductCard } from '../components/ProductCard';
import { products, families, shops, categories, getProduct, getProductsByFamily } from '../data/products';
import { formatKWD } from '../lib/cart';
import { brandKey } from '../lib/brand';
import { BrandLogo } from '../components/BrandLogo';
import { CategoryIcon } from '../components/CategoryIcon';
import { motion } from 'framer-motion';

export function HomePage() {
  return (
    <>
      <SimpleHero />
      <QuickNav />
      <PromoStrip />
      <ProductFamilies />
      <ShopByBrand />
      <NewArrivals />
      <ShopsRail />
      <StillLooking />
      <div className="h-8" />
    </>
  );
}

/* ────────── SIMPLE HERO ────────── */
function SimpleHero() {
  const family = families[0]; // iPhone 17
  const heroImage = getProduct(family.productIds[0])?.media.image;
  const packshot = isPackshot(heroImage);
  return (
    <section className="pt-14 px-4 pb-2">
      <Link to={`/f/${family.id}`} className="block active:scale-[0.99] transition-transform">
        <div
          className="relative rounded-2xl overflow-hidden aspect-[4/3]"
          style={packshot
            ? { backgroundColor: PACKSHOT_BG, color: '#021442' }
            : { backgroundColor: family.heroPalette[0], color: family.heroPalette[2] || '#ffffff' }}
        >
          {packshot ? (
            <img src={heroImage} alt={family.name} decoding="async" className="absolute right-0 top-0 h-full w-1/2 object-contain py-5 pr-3" />
          ) : (
            <>
              <PhoneArt
                bg={family.heroPalette[0]}
                fg={family.heroPalette[1]}
                accent="#0062FF"
                brand={brandKey(family.brand)}
                image={heroImage}
                alt={family.name}
                variant="monolith"
                className="w-full h-full"
              />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            </>
          )}
          <div className={`absolute inset-y-0 left-0 p-5 flex flex-col justify-end z-10 ${packshot ? 'w-[55%]' : 'right-0'}`}>
            <div className={`inline-flex items-center gap-1.5 self-start mb-3 px-2.5 py-1 rounded-full text-[11px] font-semibold ${packshot ? 'bg-primary/10 text-primary' : 'bg-white/20 backdrop-blur-md'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-primary-300" />
              New this week
            </div>
            <div className="text-xs font-semibold opacity-85 mb-1">{family.brand}</div>
            <h1 className="fraunces-tight text-4xl font-black leading-none tracking-tightest">{family.name}</h1>
            <p className="mt-2 text-sm opacity-90 max-w-[36ch] leading-snug">{family.tagline}</p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              Explore the story
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}

/* ────────── QUICK NAV — categories with See all ────────── */
function QuickNav() {
  const items = [
    { id: 'phones', label: 'Phones' },
    { id: 'laptops', label: 'Laptops' },
    { id: 'audio', label: 'Audio' },
    { id: 'wearables', label: 'Wearables' },
    { id: 'gaming', label: 'Gaming' },
    { id: 'cameras', label: 'Cameras' },
    { id: 'tv', label: 'TVs' },
    { id: 'accessories', label: 'Accessories' },
  ];
  return (
    <section className="bg-white border-b border-gray-100 pt-4 pb-4">
      <div className="px-4 flex items-baseline justify-between mb-3">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Categories</h2>
        <Link to="/categories" className="text-xs text-primary font-semibold">See all</Link>
      </div>
      <div className="flex overflow-x-auto no-scrollbar px-4 gap-4 scroll-touch">
        {items.map(c => (
          <Link key={c.id} to={`/c/${c.id}`} className="shrink-0 flex flex-col items-center gap-1.5 active:opacity-70 transition-opacity">
            <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-900 border border-gray-100">
              <CategoryIcon id={c.id} className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-medium text-gray-700 max-w-[72px] text-center leading-tight">{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ────────── OFFERS — full-width banner + quick deals grid ────────── */
function PromoStrip() {
  const discounted = products.filter(p => p.compareAt).slice(0, 4);
  return (
    <section className="px-4 pt-5 pb-2">
      <SectionHeader title="Offers this week" href="/deals" />
      {/* Featured deal banner */}
      <Link
        to="/f/iphone-17"
        className="block rounded-2xl overflow-hidden bg-gray-900 text-white p-5 relative active:scale-[0.98] transition-transform"
      >
        <div className="absolute -right-8 -bottom-16 w-56 h-56 rounded-full bg-primary opacity-40 blur-2xl" />
        <div className="relative flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[10px] font-semibold text-primary-300 mb-1.5">Limited · Through 31 Aug</div>
            <div className="fraunces-tight text-3xl font-black leading-none tabular">30 KD off</div>
            <div className="text-sm font-medium mt-1.5">iPhone 17 · 512GB and 1TB</div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold">
              Shop iPhone
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
          <div className="text-[64px] leading-none font-black tabular text-primary-300/40 shrink-0">%</div>
        </div>
      </Link>

      {/* Quick deals grid */}
      {discounted.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {discounted.slice(0, 4).map(p => {
            const discount = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
            return (
              <Link key={p.id} to={`/p/${p.id}`} className="rounded-2xl bg-gray-50 border border-gray-100 p-3 flex items-center gap-2.5 active:bg-gray-100 transition-colors">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0" style={{ backgroundColor: p.media.bg }}>
                  <PhoneArt bg={p.media.bg} fg={p.media.fg} accent={p.media.accent} brand={brandKey(p.brand)} image={p.media.image} alt={p.name} className="w-full h-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] text-gray-500 font-medium">{p.brand}</div>
                  <div className="text-xs font-semibold text-gray-900 line-clamp-1">{p.name}</div>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <div className="text-xs tabular font-bold text-primary">−{discount}%</div>
                    <div className="text-[10px] text-gray-500 tabular">{formatKWD(p.price)}</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

function SectionHeader({ title, href }: { title: string; href?: string }) {
  return (
    <div className="flex items-baseline justify-between mb-3">
      <h2 className="text-lg font-bold text-gray-900 tracking-tight">{title}</h2>
      {href && <Link to={href} className="text-xs text-primary font-semibold">See all</Link>}
    </div>
  );
}

/* ────────── PRODUCT FAMILIES (was: Trending phone families) ────────── */
function ProductFamilies() {
  const featured = families.slice(0, 4);
  return (
    <section className="mt-4 pt-4 pb-4 border-t border-gray-100">
      <div className="px-4">
        <SectionHeader title="Product families" href="/families" />
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-4">
        {featured.map(f => {
          const familyProducts = getProductsByFamily(f.id);
          const firstImage = familyProducts[0]?.media.image;
          const priceFrom = familyProducts.length ? Math.min(...familyProducts.map(p => p.price)) : 0;
          const brands = Array.from(new Set(familyProducts.map(p => p.brand)));
          return (
            <Link to={`/f/${f.id}`} key={f.id} className="shrink-0 w-[78%] max-w-[320px] group active:scale-[0.99] transition-transform">
              <div className="rounded-2xl overflow-hidden bg-white border border-gray-100">
                <div
                  className="relative aspect-[4/3] overflow-hidden"
                  style={isPackshot(firstImage)
                    ? { backgroundColor: PACKSHOT_BG, color: '#021442' }
                    : { backgroundColor: f.heroPalette[0], color: f.heroPalette[2] || '#ffffff' }}
                >
                  {isPackshot(firstImage) ? (
                    <img src={firstImage} alt={f.name} loading="lazy" decoding="async" className="absolute right-0 top-0 h-full w-1/2 object-contain py-4 pr-2" />
                  ) : (
                    <>
                      <PhoneArt bg={f.heroPalette[0]} fg={f.heroPalette[1]} accent="#0062FF" brand={brandKey(f.brand)} image={firstImage} alt={f.name} variant={f.heroArtwork} className="w-full h-full" />
                      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    </>
                  )}
                  <div className={`absolute inset-y-0 left-0 p-4 flex flex-col justify-end z-10 ${isPackshot(firstImage) ? 'w-[55%]' : 'right-0'}`}>
                    <div className="text-[11px] font-semibold opacity-85 mb-1">{f.brand}</div>
                    <div className="fraunces-tight text-2xl font-black leading-none tracking-tight">{f.name}</div>
                    <div className="text-xs mt-1 opacity-85 max-w-[26ch] leading-snug">{f.tagline}</div>
                  </div>
                </div>
                <div className="p-3 flex items-center justify-between gap-2 text-xs">
                  <div className="text-gray-500">
                    <span className="tabular font-bold text-gray-900">{familyProducts.length}</span> {familyProducts.length === 1 ? 'model' : 'models'}
                    <span className="text-gray-300 mx-1.5">·</span>
                    {brands.length} brand{brands.length === 1 ? '' : 's'}
                  </div>
                  <div className="text-gray-500">
                    from <span className="tabular font-bold text-gray-900">{formatKWD(priceFrom)}</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ────────── SHOP BY BRAND — with See all ────────── */
function ShopByBrand() {
  const brandList = ['Apple', 'Samsung', 'Google', 'Nothing', 'OnePlus', 'Xiaomi', 'Honor'];
  return (
    <section className="px-4 pt-6 pb-3">
      <SectionHeader title="Shop by brand" href="/brands" />
      <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-touch -mx-4 px-4">
        {brandList.map(b => (
          <Link
            key={b}
            to={`/brand/${b.toLowerCase()}`}
            className="shrink-0 h-14 w-24 rounded-2xl flex items-center justify-center bg-gray-50 border border-gray-100 active:bg-gray-100 transition-colors"
            aria-label={b}
          >
            <BrandLogo brand={b} className="h-5 w-16" style={{ color: '#021442' }} />
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ────────── NEW ARRIVALS ────────── */
function NewArrivals() {
  const picks = products.slice(0, 6);
  return (
    <section className="mt-4 pt-4 pb-4 bg-gray-50 border-y border-gray-100">
      <div className="px-4">
        <SectionHeader title="Just landed" href="/c/phones?sort=new" />
      </div>
      <div className="px-4 grid grid-cols-2 gap-3">
        {picks.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
      </div>
    </section>
  );
}

/* ────────── SHOPS RAIL ────────── */
function ShopsRail() {
  return (
    <section className="mt-6 pt-4 pb-2 border-t border-gray-100">
      <div className="px-4">
        <SectionHeader title="Trusted merchants" href="/shops" />
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-4">
        {shops.slice(0, 4).map(s => (
          <Link to={`/s/${s.id}`} key={s.id} className="shrink-0 w-[64%] max-w-[240px] active:scale-[0.98] transition-transform">
            <div className="rounded-2xl overflow-hidden aspect-[5/4] p-4 flex flex-col justify-between"
              style={{ backgroundColor: s.palette[0], color: s.palette[1] }}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="opacity-80">{s.established ? `Est. ${s.established}` : `Delivery in ${s.deliveryDays} day${s.deliveryDays === 1 ? '' : 's'}`}</span>
                {s.verified && <VerifiedTick />}
              </div>
              <div>
                <div className="fraunces-tight text-2xl font-black leading-none">{s.name}</div>
                <div className="text-[11px] opacity-80 mt-1.5">{s.location}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function VerifiedTick() {
  return (
    <span className="inline-flex items-center gap-1 opacity-90">
      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor"><path d="M8 0l1.9 1.5 2.4-0.4 0.4 2.4L14.5 5 13 6.9l1.5 2L12.7 10.5l-0.4 2.4-2.4-0.4L8 14l-1.9-1.5-2.4 0.4-0.4-2.4L1.5 9 3 6.9 1.5 5l1.8-1.5 0.4-2.4 2.4 0.4z" /></svg>
      Verified
    </span>
  );
}

/* ────────── STILL LOOKING ────────── */
function StillLooking() {
  return (
    <section className="px-4 mt-6">
      <div className="rounded-2xl bg-gray-50 border border-gray-100 p-5">
        <div className="text-[11px] font-semibold text-primary mb-2">Also on 4Sale</div>
        <h3 className="fraunces-tight text-2xl font-black leading-tight tracking-tight text-gray-900">
          Looking for pre-owned?
        </h3>
        <p className="mt-2 text-sm text-gray-600 max-w-[42ch]">
          Our classifieds marketplace has phones, cars, homes and everything else — with the same buyer protection.
        </p>
        <a href="#" className="mt-3 inline-flex items-center gap-1.5 text-primary text-sm font-semibold">
          Browse marketplace
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </div>
    </section>
  );
}

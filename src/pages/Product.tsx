import { useState, useMemo } from 'react';
import { useRouter, Link } from '../lib/router';
import { getProduct, getShop, getFamily, products as ALL } from '../data/products';
import { PhoneArt, ColorSwatch, isPackshot } from '../components/PhoneArt';
import { RichSection } from '../components/RichContent';
import { ProductCard } from '../components/ProductCard';
import { useCart, formatKWD } from '../lib/cart';
import { brandKey } from '../lib/brand';
import { AnimatePresence, motion } from 'framer-motion';

export function ProductPage({ id }: { id: string }) {
  const product = getProduct(id);
  const { navigate } = useRouter();
  if (!product) return <div className="pt-32 px-6 text-center text-gray-500">Product not found.</div>;

  const shop = getShop(product.shopId)!;
  const family = getFamily(product.familyId);
  const brand = brandKey(product.brand);
  const [color, setColor] = useState(product.colors[0]);
  const [storage, setStorage] = useState(product.storage[0]);
  const [tradeIn, setTradeIn] = useState(false);
  const [addToast, setAddToast] = useState(false);
  const { add } = useCart();

  const price = product.price + storage.delta;
  const monthly = (price / 4).toFixed(0);

  const handleAdd = () => {
    add({ productId: product.id, color: color.id, storage: storage.size, qty: 1 });
    setAddToast(true);
    setTimeout(() => setAddToast(false), 2400);
  };

  // Quick facts: pull the most impressive spec from each group
  const quickFacts = useMemo(() => {
    const bySignal = ['Chip', 'Camera', 'Battery', 'Display'];
    const facts: { label: string; value: string }[] = [];
    for (const group of bySignal) {
      const found = product.specs.find(s => s.group === group);
      if (found) facts.push({ label: found.group ?? '', value: shortValue(found.value) });
      if (facts.length >= 4) break;
    }
    return facts;
  }, [product]);

  // Related in family + related in category
  const relatedFamily = ALL.filter(p => p.familyId === product.familyId && p.id !== product.id);
  const relatedCategory = ALL.filter(p => p.category === product.category && p.familyId !== product.familyId).slice(0, 4);

  return (
    <div className="bg-white pb-24">
      {/* Hero */}
      <section className="relative aspect-square overflow-hidden" style={{ backgroundColor: color.hex }}>
        <PhoneArt
          bg={color.hex}
          fg={color.hex2 ?? tintFor(color.hex)}
          accent={product.media.accent}
          brand={brand}
          image={color.image ?? product.media.image}
          alt={`${product.name} in ${color.name}`}
          variant="monolith"
          animated
          packshotPadding="22% 10% 12%"
          className="w-full h-full"
        />
        {product.badges?.length ? (
          <div className="absolute top-16 left-4 flex items-center gap-2 z-10">
            {product.badges.map(b => (
              <span key={b} className="bg-white/95 backdrop-blur-md text-gray-900 text-[11px] px-2.5 py-1 font-semibold rounded-full">
                {b}
              </span>
            ))}
          </div>
        ) : null}
        <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-medium ${isPackshot(color.image ?? product.media.image) ? 'text-gray-500' : 'text-white/90'}`}>
          <span>{color.name}</span>
          <span className="tabular">{storage.size}</span>
        </div>
      </section>

      {/* Colour thumbnails (like a mini gallery) */}
      {product.colors.length > 1 && (
        <div className="px-4 pt-3 flex gap-2 overflow-x-auto no-scrollbar">
          {product.colors.map(c => (
            <button
              key={c.id}
              onClick={() => setColor(c)}
              className={`shrink-0 aspect-square w-14 rounded-2xl overflow-hidden border-2 transition-colors ${color.id === c.id ? 'border-primary' : 'border-transparent'}`}
              style={{ backgroundColor: c.hex }}
              aria-label={c.name}
            >
              <PhoneArt bg={c.hex} fg={c.hex2 ?? tintFor(c.hex)} brand={brand} image={c.image ?? product.media.image} className="w-full h-full" />
            </button>
          ))}
        </div>
      )}

      {/* Header — brand + title + price */}
      <section className="px-4 pt-4">
        <nav className="text-xs text-gray-500 mb-3 flex items-center gap-1.5">
          <Link to="/" className="active:text-primary">Home</Link>
          <span className="text-gray-300">/</span>
          <Link to={`/c/${product.category}`} className="capitalize active:text-primary">{product.category}</Link>
          <span className="text-gray-300">/</span>
          <Link to={`/brand/${product.brand.toLowerCase()}`} className="active:text-primary">{product.brand}</Link>
        </nav>

        <div className="text-xs text-primary font-semibold mb-1">{product.brand}</div>
        <h1 className="fraunces-tight font-black tracking-tightest leading-[0.95] text-[clamp(1.8rem,7vw,2.6rem)] text-gray-900">
          {product.name}
        </h1>
        <p className="mt-2 text-sm text-gray-500 leading-snug max-w-[38ch]">{product.tagline}</p>

        <div className="mt-4 flex items-baseline gap-2 flex-wrap">
          <div className="tabular text-3xl font-bold text-gray-900">{formatKWD(price)}</div>
          {product.compareAt && <div className="text-sm text-gray-400 line-through tabular">{formatKWD(product.compareAt + storage.delta)}</div>}
          <div className="text-xs text-gray-500 basis-full">or <span className="tabular text-gray-900 font-semibold">{monthly} KD</span> × 4 with Tabby</div>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-gray-500">
          <span className="text-warning-500">★</span>
          <span className="tabular text-gray-900 font-semibold">{product.rating.toFixed(1)}</span>
          <span className="tabular">({product.reviewCount.toLocaleString()} reviews)</span>
        </div>
      </section>

      {/* Quick-facts strip */}
      <section className="px-4 mt-5">
        <div className="grid grid-cols-4 gap-2">
          {quickFacts.map(f => (
            <div key={f.label} className="rounded-2xl bg-gray-50 border border-gray-100 p-2.5">
              <div className="text-[10px] text-gray-500">{f.label}</div>
              <div className="text-[11px] font-semibold text-gray-900 leading-tight mt-0.5 line-clamp-2">{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Colour + storage pickers */}
      <section className="px-4 mt-6">
        <div className="flex items-baseline justify-between mb-3">
          <div className="text-sm font-semibold text-gray-900">Colour</div>
          <div className="text-xs text-gray-500">{color.name}</div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {product.colors.map(c => (
            <button key={c.id} onClick={() => setColor(c)} aria-label={c.name} className="active:scale-95 transition-transform">
              <ColorSwatch hex={c.hex} hex2={c.hex2} size={34} ringed={color.id === c.id} />
            </button>
          ))}
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold text-gray-900 mb-3">Storage</div>
          <div className="grid grid-cols-2 gap-2">
            {product.storage.map(s => (
              <button
                key={s.size}
                onClick={() => setStorage(s)}
                className={`tabular text-sm py-3 px-4 rounded-2xl border transition-colors text-left ${
                  storage.size === s.size ? 'bg-primary/5 border-primary text-primary' : 'border-gray-200 text-gray-900 active:bg-gray-50'
                }`}
              >
                <div className="font-semibold">{s.size}</div>
                {s.delta > 0 && <div className="text-[11px] opacity-70">+{s.delta} KD</div>}
              </button>
            ))}
          </div>
        </div>

        {/* Trade-in */}
        <label className="mt-5 flex items-center justify-between p-4 rounded-2xl bg-gray-50 cursor-pointer">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-900">Trade in your old phone</div>
            <div className="text-xs text-gray-500 mt-0.5">Instant credit up to 120 KD</div>
          </div>
          <span className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${tradeIn ? 'bg-primary' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${tradeIn ? 'left-5' : 'left-0.5'}`} />
          </span>
          <input type="checkbox" checked={tradeIn} onChange={(e) => setTradeIn(e.target.checked)} className="sr-only" />
        </label>

        {/* Delivery block */}
        <div className="mt-4 rounded-2xl border border-gray-100 divide-y divide-gray-100">
          <Row icon={<DotSuccess />} text={<>In stock at <Link to={`/s/${shop.id}`} className="text-primary font-semibold">{shop.name}</Link></>} />
          <Row icon={<IconBox />} text={`Free delivery · ${product.deliveryDays === 1 ? 'Tomorrow' : `in ${product.deliveryDays} days`}`} />
          <Row icon={<IconShield />} text="14-day returns · Authentic guarantee by 4Sale" />
        </div>
      </section>

      {/* Rich content — the story */}
      {product.rich.map((block, i) => (
        <RichSection key={i} block={block} media={product.media} colors={product.colors} productHero={false} />
      ))}

      {/* Specs */}
      <SpecsSection product={product} />

      {/* Sold by */}
      <section className="px-4 pt-4 pb-6">
        <Link to={`/s/${shop.id}`} className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 active:bg-gray-50">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shrink-0" style={{ backgroundColor: shop.palette[0], color: shop.palette[1] }}>
            {shop.name.slice(0, 1)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs text-gray-500">Sold and shipped by</div>
            <div className="text-sm font-bold text-gray-900">{shop.name}</div>
            <div className="text-xs text-gray-500">★ {shop.rating}{shop.established ? ` · Est. ${shop.established}` : ''}</div>
          </div>
          <svg viewBox="0 0 16 16" className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
      </section>

      {/* More in family */}
      {relatedFamily.length > 0 && family && (
        <section className="px-4 pb-6">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="text-xs text-primary font-semibold">The line-up</div>
              <h2 className="text-lg font-bold text-gray-900">More in {family.name}</h2>
            </div>
            <Link to={`/f/${family.id}`} className="text-xs text-primary font-semibold">See family</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch -mx-4 px-4">
            {relatedFamily.map((p, i) => (
              <div key={p.id} className="shrink-0 w-[62%] max-w-[240px]">
                <ProductCard product={p} variant="rounded" index={i} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Also consider */}
      {relatedCategory.length > 0 && (
        <section className="px-4 pb-6">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">You might also like</h2>
            <Link to={`/c/${product.category}`} className="text-xs text-primary font-semibold">See all</Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {relatedCategory.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
          </div>
        </section>
      )}

      {/* Sticky buy bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white/98 backdrop-blur-md border-t border-gray-100 px-4 py-3 flex items-center gap-3" style={{ paddingBottom: `max(env(safe-area-inset-bottom), 12px)` }}>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] text-gray-500">{color.name} · {storage.size}</div>
          <div className="text-sm tabular font-bold text-gray-900">{formatKWD(price)}</div>
        </div>
        <button onClick={handleAdd} className="btn-primary flex-1">Add to bag</button>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {addToast && (
          <motion.div
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="fixed bottom-24 left-4 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl relative overflow-hidden shrink-0" style={{ backgroundColor: color.hex }}>
              <PhoneArt bg={color.hex} fg={color.hex2 ?? tintFor(color.hex)} brand={brand} image={color.image ?? product.media.image} className="w-full h-full" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-white/70">Added to bag</div>
              <div className="text-sm font-semibold truncate">{product.name} · {storage.size}</div>
            </div>
            <button onClick={() => navigate('/cart')} className="text-sm font-semibold text-primary-300 active:opacity-60">View</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function shortValue(v: string): string {
  // Truncate specs like "Snapdragon 8 Elite for Galaxy" → "Snapdragon 8 Elite"
  if (v.length <= 22) return v;
  const cut = v.slice(0, 22).replace(/[·,]?\s*$/, '');
  return cut + '…';
}

function Row({ icon, text }: { icon: React.ReactNode; text: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 text-sm text-gray-900">
      <span className="shrink-0">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function DotSuccess() { return <span className="w-2 h-2 rounded-full bg-success-500 inline-block" />; }
function IconBox() { return <svg viewBox="0 0 20 20" className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 6l7-3 7 3v8l-7 3-7-3V6z"/><path d="M3 6l7 3 7-3M10 9v9" /></svg>; }
function IconShield() { return <svg viewBox="0 0 20 20" className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M10 2l6 2v5c0 4-3 7-6 8-3-1-6-4-6-8V4l6-2z"/><path d="M7 10l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>; }

function tintFor(hex: string): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.5 ? '#3a332e' : '#efe9de';
}

function SpecsSection({ product }: any) {
  const groups = useMemo(() => {
    const map: Record<string, typeof product.specs> = {};
    for (const s of product.specs) {
      const key = s.group ?? 'General';
      (map[key] ??= []).push(s);
    }
    return map;
  }, [product]);

  return (
    <section className="px-4 py-8 bg-gray-50 border-y border-gray-100">
      <div className="mb-5">
        <div className="text-xs text-primary font-semibold mb-1">Full specification</div>
        <h2 className="fraunces-tight text-2xl font-black tracking-tight text-gray-900">The details, for the details-obsessed.</h2>
      </div>
      <div className="space-y-3">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group} className="rounded-2xl bg-white border border-gray-100 overflow-hidden">
            <div className="px-4 py-2.5 text-xs font-bold text-gray-900 bg-gray-50 border-b border-gray-100">{group}</div>
            <dl className="divide-y divide-gray-100">
              {items.map((s: any, i: number) => (
                <div key={i} className="grid grid-cols-[minmax(0,10ch)_1fr] gap-3 px-4 py-3 text-sm">
                  <dt className="text-gray-500 text-xs pt-0.5">{s.label}</dt>
                  <dd className="font-semibold tabular text-gray-900">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

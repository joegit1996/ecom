import { Link, useRouter } from '../lib/router';
import { useCart, formatKWD } from '../lib/cart';
import { getProduct, getShopForProduct, deliveryLabel } from '../data/products';
import { PhoneArt, ColorSwatch } from '../components/PhoneArt';
import { brandKey } from '../lib/brand';
import { AnimatePresence, motion } from 'framer-motion';

export function CartPage() {
  const { items, updateQty, remove, subtotal, count, clear } = useCart();
  const { navigate } = useRouter();

  const shipping = subtotal > 200 ? 0 : 3;
  const total = subtotal + shipping;

  // One bag, N fulfilments: items are grouped by the merchant that ships them.
  const groups = (() => {
    const byShop = new Map<string, { shop: ReturnType<typeof getShopForProduct>; entries: { it: typeof items[number]; idx: number }[] }>();
    items.forEach((it, idx) => {
      const shop = getShopForProduct(it.productId);
      const key = shop?.id ?? 'unknown';
      if (!byShop.has(key)) byShop.set(key, { shop, entries: [] });
      byShop.get(key)!.entries.push({ it, idx });
    });
    return [...byShop.values()];
  })();

  if (count === 0) {
    return (
      <div className="pt-20 pb-24 px-6 text-center min-h-[80vh] flex flex-col justify-center items-center">
        <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-6">
          <svg viewBox="0 0 24 24" className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 6h16l-1.4 10a2 2 0 0 1-2 1.7H7.4a2 2 0 0 1-2-1.7L4 6Z" strokeLinejoin="round" />
            <path d="M9 6a3 3 0 0 1 6 0" />
          </svg>
        </div>
        <div className="fraunces-tight text-3xl font-black text-gray-900 mb-2">Your bag is empty</div>
        <p className="text-sm text-gray-500 max-w-[36ch] mb-6">Browse the shop and add something you'll love.</p>
        <Link to="/c/phones" className="btn-primary">Shop phones</Link>
      </div>
    );
  }

  return (
    <div className="pt-16 pb-32 bg-white min-h-screen">
      <div className="px-4">
        <div className="mb-4 flex items-baseline justify-between">
          <div>
            <div className="text-xs text-gray-500 mb-1">Your bag</div>
            <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">
              {count} item{count === 1 ? '' : 's'}
            </h1>
          </div>
          <button onClick={() => clear()} className="text-xs text-gray-500 active:text-primary font-medium">Empty</button>
        </div>

        <div className="space-y-3">
          {groups.map(({ shop, entries }) => (
          <div key={shop?.id ?? 'unknown'} className="rounded-2xl border border-gray-100 overflow-hidden">
            {/* Fulfilled-by header — the shop that ships this group, and its fixed SLA */}
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-[10px] text-gray-500 shrink-0">Sold &amp; shipped by</span>
                <Link to={`/s/${shop?.id}`} className="text-xs font-bold text-gray-900 truncate active:text-primary transition-colors">
                  {shop?.name ?? 'Marketplace seller'}
                </Link>
                {shop?.verified && (
                  <svg viewBox="0 0 16 16" className="w-3 h-3 text-primary shrink-0" fill="currentColor" aria-label="Verified">
                    <path d="M8 0.8l1.9 1.4 2.3-.2.6 2.2 1.9 1.3-1 2.1 1 2.1-1.9 1.3-.6 2.2-2.3-.2L8 15.2l-1.9-1.4-2.3.2-.6-2.2L1.3 10.5l1-2.1-1-2.1 1.9-1.3.6-2.2 2.3.2L8 .8Z"/>
                    <path d="M5.6 8.1l1.6 1.6 3.2-3.4" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <div className="text-[10px] font-semibold text-gray-900 shrink-0 bg-white border border-gray-200 rounded-full px-2 py-0.5">
                {deliveryLabel(shop?.deliveryDays ?? 3)}
              </div>
            </div>
          <div className="divide-y divide-gray-100">
          <AnimatePresence>
            {entries.map(({ it, idx }) => {
              const p = getProduct(it.productId);
              if (!p) return null;
              const color = p.colors.find(c => c.id === it.color) ?? p.colors[0];
              const storage = p.storage.find(s => s.size === it.storage) ?? p.storage[0];
              const line = (p.price + storage.delta) * it.qty;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                >
                  <div className="grid grid-cols-[88px_1fr] gap-3 p-3 items-start">
                    <Link to={`/p/${p.id}`} className="block active:scale-[0.98] transition-transform">
                      <div className="aspect-square rounded-2xl overflow-hidden" style={{ backgroundColor: color.hex }}>
                        <PhoneArt bg={color.hex} fg={color.hex2 ?? '#efe9de'} brand={brandKey(p.brand)} image={color.image ?? p.media.image} alt={p.name} variant="monolith" className="w-full h-full" />
                      </div>
                    </Link>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] text-gray-500 font-medium">{p.brand}</div>
                          <Link to={`/p/${p.id}`} className="text-sm font-semibold text-gray-900 line-clamp-2 active:text-primary transition-colors">
                            {p.name}
                          </Link>
                        </div>
                        <div className="text-sm tabular font-bold text-gray-900 shrink-0">{formatKWD(line)}</div>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-gray-500">
                        <ColorSwatch hex={color.hex} hex2={color.hex2} size={10} />
                        <span>{color.name}</span>
                        <span className="text-gray-300">·</span>
                        <span className="tabular">{storage.size}</span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-gray-200 rounded-full h-8">
                          <button onClick={() => updateQty(idx, it.qty - 1)} className="w-8 h-8 flex items-center justify-center active:bg-gray-100 rounded-l-full">
                            <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 6h8" strokeLinecap="round"/></svg>
                          </button>
                          <div className="w-8 text-center text-sm tabular font-semibold">{it.qty}</div>
                          <button onClick={() => updateQty(idx, it.qty + 1)} className="w-8 h-8 flex items-center justify-center active:bg-gray-100 rounded-r-full">
                            <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 6h8M6 2v8" strokeLinecap="round"/></svg>
                          </button>
                        </div>
                        <button onClick={() => remove(idx)} className="text-xs text-gray-500 active:text-error-500">Remove</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          </div>
          </div>
          ))}
        </div>

        {/* Promo */}
        <div className="mt-4 rounded-2xl bg-gray-50 border border-gray-100 p-4">
          <div className="text-xs text-gray-500 mb-2">Have a promo code?</div>
          <div className="flex gap-2">
            <input placeholder="e.g. 4SALE20" className="flex-1 h-10 rounded-full bg-white border border-gray-200 px-4 text-sm outline-none focus:border-primary transition-colors" />
            <button className="h-10 px-4 rounded-full border border-gray-200 bg-white text-xs font-semibold active:bg-gray-100 transition-colors">Apply</button>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-4 rounded-2xl border border-gray-100 p-4">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500"><dt>Subtotal</dt><dd className="tabular text-gray-900 font-medium">{formatKWD(subtotal)}</dd></div>
            <div className="flex justify-between text-gray-500"><dt>Shipping</dt><dd className="tabular text-gray-900 font-medium">{shipping === 0 ? 'Free' : formatKWD(shipping)}</dd></div>
            <div className="flex justify-between text-gray-500 text-xs"><dt>VAT</dt><dd className="italic">Included</dd></div>
            <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
              <dt className="font-semibold text-gray-900">Total</dt>
              <dd className="fraunces-tight text-2xl font-black tabular text-gray-900">{formatKWD(total)}</dd>
            </div>
          </dl>
          <div className="mt-2 text-xs text-gray-500">
            or <span className="tabular text-gray-900 font-semibold">{(total / 4).toFixed(2)} KD</span> × 4 with Tabby
          </div>
        </div>

        {/* Reassurance */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[['↩', '14-day returns'], ['✓', 'Authentic'], ['🛡', 'Buyer protection']].map(([i, t]) => (
            <div key={t} className="rounded-2xl bg-gray-50 border border-gray-100 py-3">
              <div className="text-base">{i}</div>
              <div className="text-[11px] text-gray-600 mt-1">{t}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky checkout */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white/98 backdrop-blur-md border-t border-gray-100 px-4 py-3 flex items-center gap-3" style={{ paddingBottom: `max(env(safe-area-inset-bottom), 12px)` }}>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] text-gray-500">Total</div>
          <div className="text-sm tabular font-bold text-gray-900">{formatKWD(total)}</div>
        </div>
        <button onClick={() => navigate('/checkout')} className="btn-primary flex-1">
          Checkout
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  );
}

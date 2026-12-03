import { useMemo } from 'react';
import { Link } from '../lib/router';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { formatKWD } from '../lib/cart';

export function DealsPage() {
  const discounted = useMemo(() => {
    return products
      .filter(p => p.compareAt)
      .map(p => ({ ...p, discount: p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0 }))
      .sort((a, b) => b.discount - a.discount);
  }, []);

  const biggest = discounted[0];
  const rest = discounted.slice(1);
  const totalSavings = discounted.reduce((sum, p) => sum + (p.compareAt! - p.price), 0);

  return (
    <div className="pt-14 pb-16 bg-white min-h-screen">
      {/* Header */}
      <div className="px-4 pt-3 pb-4">
        <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
          <Link to="/" className="active:text-primary">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">Offers</span>
        </nav>
        <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Offers this week</h1>
        <p className="mt-1.5 text-sm text-gray-500 max-w-[42ch]">
          {discounted.length} deals · up to <span className="tabular text-gray-900 font-semibold">{formatKWD(totalSavings)}</span> in total savings.
        </p>
      </div>

      {/* Biggest deal spotlight */}
      {biggest && (
        <section className="px-4 pb-4">
          <Link to={`/p/${biggest.id}`} className="block rounded-2xl overflow-hidden bg-gray-900 text-white p-5 relative active:scale-[0.99] transition-transform">
            <div className="absolute -right-8 -bottom-16 w-56 h-56 rounded-full bg-primary opacity-40 blur-2xl" />
            <div className="relative">
              <div className="text-[10px] font-semibold text-primary-300 mb-2">Biggest deal · this week</div>
              <div className="flex items-baseline gap-3">
                <div className="fraunces-tight text-6xl font-black leading-none tabular">−{biggest.discount}%</div>
                <div className="text-xs opacity-70">off</div>
              </div>
              <div className="mt-3 text-lg font-semibold">{biggest.name}</div>
              <div className="mt-1 text-xs text-white/70 tabular">
                <span className="line-through">{formatKWD(biggest.compareAt!)}</span> → <span className="text-white font-bold">{formatKWD(biggest.price)}</span>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold">
                Shop deal
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* All deals */}
      <section className="px-4">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-lg font-bold text-gray-900">All deals</h2>
          <div className="text-xs text-gray-500 tabular">{discounted.length}</div>
        </div>
        {rest.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {rest.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
          </div>
        ) : (
          <div className="text-center py-8 text-sm text-gray-500">No other deals right now — check back soon.</div>
        )}
      </section>
    </div>
  );
}

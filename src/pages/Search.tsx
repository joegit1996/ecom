import { useMemo, useState } from 'react';
import { useRouter, Link } from '../lib/router';
import { products, families, shops, searchSuggestions, recentSearches } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'framer-motion';

export function SearchPage() {
  const { params, navigate } = useRouter();
  const initial = params.q || '';
  const [q, setQ] = useState(initial);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return { products: [], families: [], shops: [] };
    return {
      products: products.filter(p =>
        (p.name + ' ' + p.brand + ' ' + p.tagline + ' ' + p.category).toLowerCase().includes(query)
      ),
      families: families.filter(f => (f.name + ' ' + f.brand).toLowerCase().includes(query)),
      shops: shops.filter(s => (s.name + ' ' + s.categories.join(' ')).toLowerCase().includes(query)),
    };
  }, [q]);

  const total = results.products.length + results.families.length + results.shops.length;

  return (
    <div className="pt-16 pb-16 bg-white min-h-screen">
      <div className="px-4">
        <form
          onSubmit={(e) => { e.preventDefault(); navigate(`/search?q=${encodeURIComponent(q)}`); }}
          className="flex items-center gap-2 bg-gray-100 rounded-full px-4 h-11"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search for anything"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} className="text-xs text-gray-500 active:text-gray-900 font-medium">Clear</button>
          )}
        </form>

        {q.trim() && (
          <div className="mt-3 text-xs text-gray-500">
            <span className="tabular font-semibold text-gray-900">{total}</span> results
          </div>
        )}

        {!q.trim() ? (
          <EmptyState />
        ) : total === 0 ? (
          <NoResults query={q} />
        ) : (
          <div className="mt-5 space-y-6">
            {results.families.length > 0 && (
              <ResultSection title="Families" count={results.families.length}>
                <div className="grid grid-cols-1 gap-2">
                  {results.families.map(f => (
                    <Link to={`/f/${f.id}`} key={f.id} className="flex items-center gap-3 rounded-2xl overflow-hidden border border-gray-100 active:bg-gray-50 transition-colors p-3">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold shrink-0" style={{ backgroundColor: f.heroPalette[0], color: f.heroPalette[2] || '#ffffff' }}>
                        {f.brand.slice(0, 1)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-gray-500 font-medium">{f.brand} · Family</div>
                        <div className="text-sm font-semibold text-gray-900">{f.name}</div>
                      </div>
                      <svg viewBox="0 0 16 16" className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </Link>
                  ))}
                </div>
              </ResultSection>
            )}

            {results.products.length > 0 && (
              <ResultSection title="Products" count={results.products.length}>
                <div className="grid grid-cols-2 gap-3">
                  {results.products.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
                </div>
              </ResultSection>
            )}

            {results.shops.length > 0 && (
              <ResultSection title="Shops" count={results.shops.length}>
                <div className="rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                  {results.shops.map(s => (
                    <Link to={`/s/${s.id}`} key={s.id} className="flex items-center gap-3 p-3 active:bg-gray-50 transition-colors">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0" style={{ backgroundColor: s.palette[0], color: s.palette[1] }}>
                        {s.name.slice(0, 1)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-gray-900">{s.name}</div>
                        <div className="text-[11px] text-gray-500">{s.location}{s.established ? ` · Est. ${s.established}` : ''}</div>
                      </div>
                      <div className="text-xs text-gray-500 tabular">★ {s.rating}</div>
                    </Link>
                  ))}
                </div>
              </ResultSection>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mt-5 space-y-6">
      <div>
        <div className="text-sm font-bold text-gray-900 mb-2">Recent</div>
        <ul className="divide-y divide-gray-100">
          {recentSearches.map(t => (
            <li key={t}>
              <a href={`#/search?q=${encodeURIComponent(t)}`} className="flex items-center gap-3 py-3 active:bg-gray-50 transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
                </svg>
                <span className="text-sm flex-1 text-gray-900">{t}</span>
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 3L4 10M11 3H5M11 3v6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="text-sm font-bold text-gray-900 mb-2">Popular now</div>
        <div className="flex flex-wrap gap-2">
          {searchSuggestions.map(t => (
            <a key={t} href={`#/search?q=${encodeURIComponent(t)}`} className="chip">{t}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function NoResults({ query }: { query: string }) {
  return (
    <div className="py-12 text-center">
      <div className="text-4xl mb-3">🔎</div>
      <div className="fraunces-tight text-xl font-bold text-gray-900 mb-2">Nothing for "{query}"</div>
      <p className="text-sm text-gray-500 mb-4">Try a shorter or broader term.</p>
      <div className="flex justify-center gap-2 flex-wrap">
        {['Phones', 'Audio', 'Laptops', 'Wearables'].map(c => (
          <Link key={c} to={`/c/${c.toLowerCase()}`} className="chip">{c}</Link>
        ))}
      </div>
    </div>
  );
}

function ResultSection({ title, count, children }: any) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-base font-bold text-gray-900">{title}</h2>
        <span className="text-xs text-gray-500 tabular">{count}</span>
      </div>
      {children}
    </motion.section>
  );
}

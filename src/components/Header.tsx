import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useRouter } from '../lib/router';
import { useCart } from '../lib/cart';
import { native } from '../lib/native';

/**
 * WEBVIEW HEADER
 * ─────────────
 * Two modes:
 *   1. Floating chrome (transparent) — while an immersive hero is in view
 *   2. Solid search-pill (matches q84sale.com) — once scrolled past the hero
 *
 * Immersive routes: home, family, product, shop. The "past hero" threshold
 * is 82% of the viewport height (heros are min-h-[85svh] or similar).
 */
export function Header() {
  const { path, navigate } = useRouter();
  const { count } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => { native.syncCartCount(count); }, [count]);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(window.innerHeight * 0.78, 320);
      setPastHero(window.scrollY > threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  // Reset the past-hero flag when route changes
  useEffect(() => { setPastHero(false); window.scrollTo(0, 0); }, [path]);

  const isImmersive = path === '/' || path.startsWith('/f/') || path.startsWith('/s/') || path.startsWith('/p/');
  const showFloating = isImmersive && !pastHero;

  return (
    <>
      {showFloating ? (
        <FloatingChrome count={count} onSearch={() => setSearchOpen(true)} onCart={() => navigate('/cart')} />
      ) : (
        <SolidChrome count={count} onSearch={() => setSearchOpen(true)} onCart={() => navigate('/cart')} />
      )}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function FloatingChrome({ count, onSearch, onCart }: { count: number; onSearch: () => void; onCart: () => void }) {
  return (
    <header
      className="fixed top-0 inset-x-0 z-40 pointer-events-none"
      style={{ paddingTop: 'max(env(safe-area-inset-top), 8px)' }}
    >
      <div className="px-3 pt-2 flex items-center justify-end gap-2 pointer-events-auto">
        <IconButton onClick={onSearch} aria-label="Search">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#021442" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
        </IconButton>
        <IconButton onClick={onCart} aria-label={`Cart, ${count} items`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#021442" strokeWidth="2">
            <path d="M4 6h16l-1.4 10a2 2 0 0 1-2 1.7H7.4a2 2 0 0 1-2-1.7L4 6Z" strokeLinejoin="round" />
            <path d="M9 6a3 3 0 0 1 6 0" />
          </svg>
          {count > 0 && <CartBadge count={count} bordered />}
        </IconButton>
      </div>
    </header>
  );
}

function SolidChrome({ count, onSearch, onCart }: { count: number; onSearch: () => void; onCart: () => void }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.25, 1, 0.5, 1] }}
      className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="px-3 py-2 flex items-center gap-2">
        <button
          onClick={onSearch}
          className="flex-1 h-10 flex items-center gap-2 px-3.5 rounded-full bg-gray-100 active:bg-gray-200 transition-colors text-left"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <span className="text-sm text-gray-500">Search for anything</span>
        </button>
        <button
          onClick={onCart}
          className="relative w-10 h-10 flex items-center justify-center rounded-full active:bg-gray-100 transition-colors"
          aria-label={`Cart, ${count} items`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#021442" strokeWidth="1.75">
            <path d="M4 6h16l-1.4 10a2 2 0 0 1-2 1.7H7.4a2 2 0 0 1-2-1.7L4 6Z" strokeLinejoin="round" />
            <path d="M9 6a3 3 0 0 1 6 0" />
          </svg>
          {count > 0 && <CartBadge count={count} />}
        </button>
      </div>
    </motion.header>
  );
}

function IconButton({ children, onClick, ...rest }: any) {
  return (
    <button
      onClick={onClick}
      className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-sm active:scale-95 transition-transform"
      {...rest}
    >
      {children}
    </button>
  );
}

function CartBadge({ count, bordered = false }: { count: number; bordered?: boolean }) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular ${bordered ? 'border-2 border-white' : 'border-2 border-white'}`}
    >
      {count}
    </motion.span>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { navigate } = useRouter();
  const [q, setQ] = useState('');

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const t = setTimeout(() => document.getElementById('sq')?.focus(), 80);
      return () => { clearTimeout(t); document.body.style.overflow = ''; };
    }
  }, [open]);

  const submit = (term?: string) => {
    const t = (term ?? q).trim();
    if (!t) return;
    native.track('search_submitted', { term: t });
    navigate(`/search?q=${encodeURIComponent(t)}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-white overflow-y-auto scroll-touch"
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
          <div className="px-3 pt-2 pb-8">
            <div className="flex items-center gap-2 py-1">
              <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex-1 flex items-center gap-2 bg-gray-100 rounded-full px-3.5 h-10">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                  id="sq"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for anything"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500"
                  enterKeyHint="search"
                />
                {q && <button type="button" onClick={() => setQ('')} className="text-xs text-gray-500 active:text-gray-900">Clear</button>}
              </form>
              <button onClick={onClose} className="text-sm text-primary font-semibold active:opacity-60 px-1">Cancel</button>
            </div>

            <div className="mt-5 px-1">
              <div className="text-sm font-bold text-gray-900 mb-2">Recent</div>
              <ul className="divide-y divide-gray-100">
                {['iPhone 17 Pro Max', 'Samsung Galaxy S26 Ultra', 'AirPods Pro 3', 'Nothing Phone (3)'].map(t => (
                  <li key={t}>
                    <button onClick={() => submit(t)} className="w-full text-left py-3 flex items-center gap-3 active:bg-gray-50">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
                      </svg>
                      <span className="text-base flex-1">{t}</span>
                      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 3L4 10M11 3H5M11 3v6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 px-1">
              <div className="text-sm font-bold text-gray-900 mb-2">Popular now</div>
              <div className="flex flex-wrap gap-2">
                {['iPhone 17 Pro Max', 'Galaxy S26 Ultra', 'Pixel 10 Pro', 'AirPods Pro 3', 'Sony WH-1000XM6', 'Nothing Phone (3)'].map(t => (
                  <button key={t} onClick={() => submit(t)} className="chip">{t}</button>
                ))}
              </div>
            </div>

            <div className="mt-6 px-1">
              <div className="text-sm font-bold text-gray-900 mb-2">Browse categories</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ['Phones', '/c/phones'], ['Laptops', '/c/laptops'],
                  ['Audio', '/c/audio'], ['Wearables', '/c/wearables'],
                  ['Gaming', '/c/gaming'], ['TVs', '/c/tv'],
                ].map(([label, to]) => (
                  <Link key={label} to={to} onClick={onClose} className="p-4 bg-gray-50 active:bg-gray-100 text-base font-semibold rounded-2xl">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

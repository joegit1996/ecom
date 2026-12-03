import { Link } from '../lib/router';
import { motion } from 'framer-motion';
import { PhoneArt, ColorSwatch } from './PhoneArt';
import { formatKWD } from '../lib/cart';
import { brandKey } from '../lib/brand';
import type { Product } from '../data/types';

type Variant = 'default' | 'wide' | 'small' | 'editorial' | 'rounded';

export function ProductCard({ product, variant = 'default', index = 0 }: { product: Product; variant?: Variant; index?: number }) {
  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const brand = brandKey(product.brand);

  if (variant === 'editorial') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, delay: index * 0.05, ease: [0.25, 1, 0.5, 1] }}
      >
        <Link to={`/p/${product.id}`} className="group block active:scale-[0.99] transition-transform">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
            <PhoneArt
              bg={product.media.bg}
              fg={product.media.fg}
              accent={product.media.accent} image={product.media.image}
              brand={brand}
              variant="monolith"
              className="w-full h-full"
            />
            {product.badges?.[0] && (
              <span className="absolute top-3 left-3 z-10 bg-white text-gray-900 text-[11px] px-2.5 py-1 font-semibold rounded-full">
                {product.badges[0]}
              </span>
            )}
          </div>
          <div className="mt-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs text-gray-500 font-medium">{product.brand}</div>
              <h3 className="mt-0.5 fraunces-tight text-xl leading-tight tracking-tight">{product.name}</h3>
              <p className="mt-1 text-sm text-gray-500 max-w-[30ch] line-clamp-1">{product.tagline}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="tabular font-bold text-gray-900">{formatKWD(product.price)}</div>
              {product.compareAt && (
                <div className="text-xs text-gray-400 line-through tabular">{formatKWD(product.compareAt)}</div>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  if (variant === 'rounded') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, delay: index * 0.04, ease: [0.25, 1, 0.5, 1] }}
      >
        <Link to={`/p/${product.id}`} className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 active:scale-[0.98] transition-transform">
          <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: product.media.bg }}>
            <PhoneArt
              bg={product.media.bg}
              fg={product.media.fg}
              accent={product.media.accent} image={product.media.image}
              brand={brand}
              variant="monolith"
              className="w-full h-full"
            />
            {discount > 0 && (
              <span className="absolute top-2 left-2 bg-primary text-white text-[11px] px-2 py-0.5 font-semibold rounded-full">
                −{discount}%
              </span>
            )}
            {product.badges?.[0] && discount === 0 && (
              <span className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm text-gray-900 text-[11px] px-2 py-0.5 font-semibold rounded-full">
                {product.badges[0]}
              </span>
            )}
          </div>
          <div className="p-3">
            <div className="text-[11px] text-gray-500 font-medium">{product.brand}</div>
            <div className="text-sm font-semibold truncate mt-0.5 text-gray-900">{product.name}</div>
            <div className="mt-2 flex items-end justify-between gap-2">
              <div className="flex items-center gap-1">
                {product.colors.slice(0, 3).map(c => <ColorSwatch key={c.id} hex={c.hex} hex2={c.hex2} size={10} />)}
                {product.colors.length > 3 && <span className="text-[10px] text-gray-400 ml-0.5">+{product.colors.length - 3}</span>}
              </div>
              <div className="text-right">
                <div className="text-sm tabular font-bold text-gray-900">{formatKWD(product.price)}</div>
                {product.compareAt && (
                  <div className="text-[10px] text-gray-400 line-through tabular -mt-0.5">{formatKWD(product.compareAt)}</div>
                )}
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  if (variant === 'small') {
    return (
      <Link to={`/p/${product.id}`} className="group block">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
          <PhoneArt bg={product.media.bg} fg={product.media.fg} accent={product.media.accent} image={product.media.image} brand={brand} className="w-full h-full" />
        </div>
        <div className="mt-2">
          <div className="text-[11px] text-gray-500 font-medium">{product.brand}</div>
          <div className="text-sm font-semibold truncate">{product.name}</div>
          <div className="text-xs tabular mt-0.5 font-semibold">{formatKWD(product.price)}</div>
        </div>
      </Link>
    );
  }

  if (variant === 'wide') {
    return (
      <Link to={`/p/${product.id}`} className="group grid grid-cols-[96px_1fr] gap-4 items-center py-3">
        <div className="aspect-square rounded-2xl bg-gray-100 relative overflow-hidden">
          <PhoneArt bg={product.media.bg} fg={product.media.fg} accent={product.media.accent} image={product.media.image} brand={brand} className="w-full h-full" />
        </div>
        <div>
          <div className="text-[11px] text-gray-500 font-medium">{product.brand}</div>
          <div className="text-sm font-semibold text-gray-900">{product.name}</div>
          <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">{product.tagline}</div>
          <div className="mt-1.5 text-sm tabular font-bold text-gray-900">{formatKWD(product.price)}</div>
        </div>
      </Link>
    );
  }

  // default — rounded photo card, matches q84sale.com mobile pattern
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.25, 1, 0.5, 1] }}
    >
      <Link to={`/p/${product.id}`} className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 active:scale-[0.98] transition-transform">
        <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: product.media.bg }}>
          <PhoneArt
            bg={product.media.bg}
            fg={product.media.fg}
            accent={product.media.accent} image={product.media.image}
            brand={brand}
            variant="monolith"
            className="w-full h-full"
          />
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-primary text-white text-[11px] px-2 py-0.5 font-semibold rounded-full">
              −{discount}%
            </span>
          )}
        </div>
        <div className="p-3">
          <div className="flex items-start justify-between gap-1">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-gray-500 font-medium">{product.brand}</div>
              <div className="text-sm font-semibold truncate text-gray-900">{product.name}</div>
            </div>
            <div className="flex items-center gap-0.5 text-[11px] text-gray-500 shrink-0 pt-0.5 tabular">
              <span className="text-warning-500">★</span>{product.rating.toFixed(1)}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 4).map(c => <ColorSwatch key={c.id} hex={c.hex} hex2={c.hex2} size={10} />)}
              {product.colors.length > 4 && <span className="text-[10px] text-gray-400 ml-0.5">+{product.colors.length - 4}</span>}
            </div>
            <div className="text-right">
              <div className="text-sm tabular font-bold text-gray-900">{formatKWD(product.price)}</div>
              {product.compareAt && (
                <div className="text-[10px] text-gray-400 line-through tabular -mt-0.5">{formatKWD(product.compareAt)}</div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

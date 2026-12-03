import { Link } from '../lib/router';
import { products, families, brands } from '../data/products';
import { BrandLogo } from '../components/BrandLogo';

export function BrandsPage() {
  return (
    <div className="pt-14 pb-16 bg-white min-h-screen">
      {/* Header */}
      <div className="px-4 pt-3 pb-5">
        <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
          <Link to="/" className="active:text-primary">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">Brands</span>
        </nav>
        <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Brands</h1>
        <p className="mt-1.5 text-sm text-gray-500 max-w-[42ch]">Every brand we carry. Tap for their story and full line-up.</p>
      </div>

      {/* Grid — real logos, monochrome, refined */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {brands.map(b => {
          const productCount = products.filter(p => p.brand === b).length;
          const familyCount = families.filter(f => f.brand === b).length;
          return (
            <Link
              key={b}
              to={`/brand/${b.toLowerCase()}`}
              className="group block rounded-2xl bg-white border border-gray-100 overflow-hidden active:scale-[0.98] transition-transform"
            >
              <div className="aspect-[5/4] flex items-center justify-center bg-gray-50 border-b border-gray-100">
                <BrandLogo brand={b} className="h-6 w-24" style={{ color: '#021442' }} />
              </div>
              <div className="p-3">
                <div className="text-sm font-bold text-gray-900">{b}</div>
                <div className="text-xs text-gray-500 tabular mt-0.5">
                  {familyCount} famil{familyCount === 1 ? 'y' : 'ies'} · {productCount} product{productCount === 1 ? '' : 's'}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

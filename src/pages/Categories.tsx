import { Link } from '../lib/router';
import { categories, products } from '../data/products';
import { CategoryIcon } from '../components/CategoryIcon';

export function CategoriesPage() {
  return (
    <div className="pt-14 pb-16 bg-white min-h-screen">
      {/* Header */}
      <div className="px-4 pt-3 pb-5">
        <nav className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
          <Link to="/" className="active:text-primary">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">Categories</span>
        </nav>
        <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Categories</h1>
        <p className="mt-1.5 text-sm text-gray-500 max-w-[42ch]">Everything we stock, sorted by department.</p>
      </div>

      {/* Grid — refined tiles, monochrome */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {categories.map(c => {
          const count = products.filter(p => p.category === c.id).length || c.count;
          return (
            <Link
              key={c.id}
              to={`/c/${c.id}`}
              className="group block rounded-2xl bg-white border border-gray-100 overflow-hidden active:scale-[0.98] transition-transform"
            >
              <div className="aspect-[5/4] flex items-center justify-center bg-gray-50 border-b border-gray-100">
                <div className="w-14 h-14 text-gray-900 flex items-center justify-center">
                  <CategoryIcon id={c.id} className="w-9 h-9" />
                </div>
              </div>
              <div className="p-3">
                <div className="text-sm font-bold text-gray-900">{c.name}</div>
                <div className="text-xs text-gray-500 tabular mt-0.5">{count} products</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

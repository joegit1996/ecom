import { Link } from '../lib/router';
import { shops } from '../data/products';

export function ShopsPage() {
  return (
    <div className="pt-16 pb-16 bg-white min-h-screen">
      <div className="px-4">
        <div className="mb-6">
          <div className="text-xs text-gray-500 mb-1">Merchants</div>
          <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Shops on 4Sale</h1>
          <p className="mt-1 text-sm text-gray-500">Every seller here is verified. Every order guaranteed.</p>
        </div>

        <div className="space-y-3">
          {shops.map(s => (
            <Link key={s.id} to={`/s/${s.id}`} className="block active:scale-[0.99] transition-transform">
              <div
                className="rounded-2xl overflow-hidden aspect-[16/9] p-5 flex flex-col justify-between relative"
                style={{ backgroundColor: s.palette[0], color: s.palette[1] }}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="opacity-80">{s.established ? `Est. ${s.established}` : `Delivery in ${s.deliveryDays} day${s.deliveryDays === 1 ? '' : 's'}`}</span>
                  {s.verified && (
                    <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-md rounded-full px-2 py-0.5">
                      <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor"><path d="M8 0l1.9 1.5 2.4-0.4 0.4 2.4L14.5 5 13 6.9l1.5 2L12.7 10.5l-0.4 2.4-2.4-0.4L8 14l-1.9-1.5-2.4 0.4-0.4-2.4L1.5 9 3 6.9 1.5 5l1.8-1.5 0.4-2.4 2.4 0.4z" /></svg>
                      Verified
                    </span>
                  )}
                </div>
                <div>
                  <div className="fraunces-tight text-3xl font-black leading-none">{s.name}</div>
                  <div className="text-[11px] opacity-80 mt-2">{s.location}</div>
                  <div className="mt-3 flex items-center justify-between text-[11px] font-semibold opacity-85">
                    <span>{s.categories.slice(0, 3).join(' · ')}</span>
                    <span className="tabular">★ {s.rating}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

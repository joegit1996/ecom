import { Link } from '../lib/router';
import { PhoneArt } from '../components/PhoneArt';
import { getProduct, getShopForProduct, deliveryLabel } from '../data/products';
import { brandKey } from '../lib/brand';

export function AccountPage() {
  /** One checkout can fan out into several sub-orders — one per fulfilling
   *  merchant. Iteration 1 shows each seller's fixed SLA rather than live
   *  tracking, so an in-transit sub-order reads "Delivery within N days". */
  const orders: {
    id: string; date: string; total: string;
    subOrders: { status: string; productId: string; color: string; line: string; on?: string }[];
  }[] = [
    {
      id: '4S-42019', date: '16 Aug 2026', total: '648.000 KD',
      subOrders: [
        { status: 'In transit', productId: 'iphone-17-pro-max', color: '#d4622a', line: '429.000 KD' },
        { status: 'Preparing',  productId: 'nothing-phone-3',   color: '#0a0a0a', line: '219.000 KD' },
      ],
    },
    {
      id: '4S-40188', date: '4 Aug 2026', total: '219.000 KD',
      subOrders: [
        { status: 'Delivered', productId: 'nothing-phone-3', color: '#0a0a0a', line: '219.000 KD', on: '4 Aug' },
      ],
    },
    {
      id: '4S-39804', date: '22 Jul 2026', total: '389.000 KD',
      subOrders: [
        { status: 'Delivered', productId: 'galaxy-s25-ultra', color: '#6b5a7a', line: '389.000 KD', on: '23 Jul' },
      ],
    },
  ];

  return (
    <div className="pt-16 pb-16 bg-white min-h-screen">
      <div className="px-4">
        <div className="mb-6">
          <div className="text-xs text-gray-500 mb-1">Your account</div>
          <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Yousef</h1>
          <p className="mt-1 text-sm text-gray-500">Member since 2019 · {orders.length} orders</p>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {[
            { label: 'Addresses', icon: '📍' },
            { label: 'Payment', icon: '💳' },
            { label: 'Support', icon: '💬' },
          ].map(q => (
            <button key={q.label} className="rounded-2xl bg-gray-50 border border-gray-100 py-4 flex flex-col items-center gap-1.5 active:bg-gray-100 transition-colors">
              <span className="text-xl">{q.icon}</span>
              <span className="text-xs font-semibold text-gray-900">{q.label}</span>
            </button>
          ))}
        </div>

        {/* Orders */}
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Recent orders</h2>
          <a href="#" className="text-xs text-primary font-semibold">See all</a>
        </div>
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o.id} className="rounded-2xl border border-gray-100 overflow-hidden">
              {/* Parent order — one payment, one reference */}
              <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-gray-50 border-b border-gray-100">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-xs font-bold text-gray-900 tabular">{o.id}</span>
                  <span className="text-[10px] text-gray-500">{o.date}</span>
                </div>
                <div className="flex items-baseline gap-2 shrink-0">
                  {o.subOrders.length > 1 && (
                    <span className="text-[10px] text-gray-500">{o.subOrders.length} sellers</span>
                  )}
                  <span className="tabular text-xs font-bold text-gray-900">{o.total}</span>
                </div>
              </div>

              {/* Sub-orders — one per fulfilling merchant, each on its own SLA */}
              <div className="divide-y divide-gray-100">
                {o.subOrders.map(so => {
                  const p = getProduct(so.productId)!;
                  const shop = getShopForProduct(so.productId);
                  const delivered = so.status === 'Delivered';
                  return (
                    <Link
                      to={`/p/${so.productId}`}
                      key={so.productId}
                      className="grid grid-cols-[56px_1fr_auto] gap-3 items-center p-3 active:bg-gray-50 transition-colors"
                    >
                      <div className="aspect-square rounded-2xl overflow-hidden" style={{ backgroundColor: so.color }}>
                        <PhoneArt bg={so.color} fg="#efe9de" brand={brandKey(p.brand)} image={p.media.image} alt={p.name} className="w-full h-full" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold mb-1">
                          <span className={`px-2 py-0.5 rounded-full ${delivered ? 'bg-success-50 text-success-700' : 'bg-primary text-white'}`}>
                            {so.status}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-gray-900 line-clamp-1">{p.name}</div>
                        <div className="text-[11px] text-gray-500 truncate">
                          <span className="text-gray-900 font-medium">{shop?.name}</span>
                          <span className="text-gray-300"> · </span>
                          {delivered
                            ? `Delivered ${so.on}`
                            : deliveryLabel(shop?.deliveryDays ?? 3)}
                        </div>
                      </div>
                      <div className="tabular text-sm font-semibold text-gray-900 text-right">{so.line}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          <Row title="Notifications" sub="Order updates on, promotions off" />
          <Row title="Language" sub="English (auto)" />
          <Row title="Sign out" danger />
        </div>
      </div>
    </div>
  );
}

function Row({ title, sub, danger }: { title: string; sub?: string; danger?: boolean }) {
  return (
    <button className="w-full rounded-2xl border border-gray-100 p-4 flex items-center justify-between active:bg-gray-50 transition-colors text-left">
      <div>
        <div className={`text-sm font-semibold ${danger ? 'text-error-500' : 'text-gray-900'}`}>{title}</div>
        {sub && <div className="text-xs text-gray-500 mt-0.5">{sub}</div>}
      </div>
      <svg viewBox="0 0 16 16" className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
  );
}

import { useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { useCart, formatKWD } from '../lib/cart';
import { getProduct, getShopForProduct, deliveryLabel } from '../data/products';
import { PhoneArt } from '../components/PhoneArt';
import { brandKey } from '../lib/brand';
import { motion, AnimatePresence } from 'framer-motion';

const steps = ['Contact', 'Delivery', 'Payment'] as const;

export function CheckoutPage() {
  const { items, subtotal, count, clear } = useCart();

  // Sub-orders: one row per merchant, each with its own fixed delivery SLA.
  const bagGroups = (() => {
    const byShop = new Map<string, { shop: ReturnType<typeof getShopForProduct>; entries: { it: typeof items[number]; i: number }[] }>();
    items.forEach((it, i) => {
      const shop = getShopForProduct(it.productId);
      const key = shop?.id ?? 'unknown';
      if (!byShop.has(key)) byShop.set(key, { shop, entries: [] });
      byShop.get(key)!.entries.push({ it, i });
    });
    return [...byShop.values()];
  })();
  const { navigate } = useRouter();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const shipping = subtotal > 200 ? 0 : 3;
  const total = subtotal + shipping;

  if (count === 0 && !done) {
    return (
      <div className="pt-32 px-6 text-center">
        <p className="text-sm text-gray-500 mb-6">Nothing to check out.</p>
        <Link to="/c/phones" className="btn-primary">Continue shopping</Link>
      </div>
    );
  }

  if (done) return <Confirmation onHome={() => navigate('/')} />;

  const next = () => step < steps.length - 1 ? setStep(step + 1) : (clear(), setDone(true));

  return (
    <div className="pt-16 pb-32 bg-white min-h-screen">
      <div className="px-4">
        <div className="mb-4 flex items-baseline justify-between">
          <div>
            <div className="text-xs text-gray-500 mb-1">Checkout</div>
            <h1 className="fraunces-tight text-3xl font-black tracking-tightest text-gray-900">Almost yours</h1>
          </div>
          <Link to="/cart" className="text-xs text-gray-500 active:text-primary font-medium">Back to bag</Link>
        </div>

        {/* Stepper */}
        <div className="mb-5">
          <div className="grid grid-cols-3 gap-2 text-xs">
            {steps.map((s, i) => (
              <button
                key={s}
                onClick={() => i < step && setStep(i)}
                className={`text-left rounded-2xl border transition-colors p-3 ${
                  i === step
                    ? 'border-primary bg-primary/5 text-primary'
                    : i < step
                    ? 'border-gray-100 bg-gray-50 text-gray-700'
                    : 'border-gray-100 text-gray-400'
                }`}
              >
                <div className="tabular text-[10px]">Step {i + 1}</div>
                <div className="mt-0.5 font-semibold text-sm">{s}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
            className="rounded-2xl border border-gray-100 p-5"
          >
            {step === 0 && <ContactStep />}
            {step === 1 && <DeliveryStep groups={bagGroups} />}
            {step === 2 && <PaymentStep />}
          </motion.div>
        </AnimatePresence>

        {/* Summary */}
        <div className="mt-4 rounded-2xl bg-gray-50 border border-gray-100 p-4">
          <div className="text-xs text-gray-500 mb-3">
            In your bag · {bagGroups.length} {bagGroups.length === 1 ? 'seller' : 'sellers'}
          </div>
          <div className="space-y-3.5">
            {bagGroups.map(({ shop, entries }) => (
            <div key={shop?.id ?? 'unknown'}>
              {/* Each seller ships separately, on its own fixed SLA */}
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-gray-200">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-[10px] text-gray-500 shrink-0">Shipped by</span>
                  <span className="text-[11px] font-bold text-gray-900 truncate">{shop?.name ?? 'Marketplace seller'}</span>
                </div>
                <span className="text-[10px] font-semibold text-gray-900 shrink-0">{deliveryLabel(shop?.deliveryDays ?? 3)}</span>
              </div>
              <div className="space-y-3">
            {entries.map(({ it, i }) => {
              const p = getProduct(it.productId); if (!p) return null;
              const color = p.colors.find(c => c.id === it.color) ?? p.colors[0];
              const storage = p.storage.find(s => s.size === it.storage) ?? p.storage[0];
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-12 h-12 relative overflow-hidden rounded-xl shrink-0" style={{ backgroundColor: color.hex }}>
                    <PhoneArt bg={color.hex} fg={color.hex2 ?? '#efe9de'} brand={brandKey(p.brand)} image={p.media.image} alt={p.name} className="w-full h-full" />
                    <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center tabular font-bold">{it.qty}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm truncate text-gray-900 font-medium">{p.name}</div>
                    <div className="text-[11px] text-gray-500">{color.name} · {storage.size}</div>
                  </div>
                  <div className="text-sm tabular font-semibold text-gray-900">{formatKWD((p.price + storage.delta) * it.qty)}</div>
                </div>
              );
            })}
              </div>
            </div>
            ))}
          </div>
          <dl className="mt-4 pt-3 border-t border-gray-200 space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-500"><dt>Subtotal</dt><dd className="tabular text-gray-900">{formatKWD(subtotal)}</dd></div>
            <div className="flex justify-between text-gray-500"><dt>Shipping</dt><dd className="tabular text-gray-900">{shipping === 0 ? 'Free' : formatKWD(shipping)}</dd></div>
            <div className="pt-2 border-t border-gray-200 flex justify-between items-baseline">
              <dt className="font-semibold text-gray-900">Total</dt>
              <dd className="fraunces-tight text-xl font-black tabular text-gray-900">{formatKWD(total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white/98 backdrop-blur-md border-t border-gray-100 px-4 py-3 flex items-center gap-3" style={{ paddingBottom: `max(env(safe-area-inset-bottom), 12px)` }}>
        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="h-11 px-4 rounded-full border border-gray-200 text-sm font-semibold text-gray-900 active:bg-gray-50">
            Back
          </button>
        )}
        <button onClick={next} className="btn-primary flex-1">
          {step === steps.length - 1 ? `Place order · ${formatKWD(total)}` : 'Continue'}
        </button>
      </div>
    </div>
  );
}

function ContactStep() {
  return (
    <div>
      <h2 className="fraunces-tight text-2xl font-black mb-4 text-gray-900">Your contact</h2>
      <div className="space-y-4">
        <Field label="Email" placeholder="you@domain.com" type="email" />
        <Field label="Mobile" placeholder="+965 5XX XXXXX" type="tel" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" />
          <Field label="Last name" />
        </div>
      </div>
      <label className="mt-4 flex items-center gap-3 cursor-pointer text-sm">
        <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary rounded" />
        <span className="text-gray-700">Send order updates by SMS</span>
      </label>
    </div>
  );
}

function DeliveryStep({ groups }: { groups: { shop: ReturnType<typeof getShopForProduct>; entries: unknown[] }[] }) {
  const [method, setMethod] = useState<'standard' | 'express' | 'pickup'>('express');
  return (
    <div>
      <h2 className="fraunces-tight text-2xl font-black mb-4 text-gray-900">Delivery address</h2>

      {/* One order, several fulfilments — each seller ships on its own fixed SLA */}
      {groups.length > 1 && (
        <div className="mb-5 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-3 py-2 bg-gray-50 border-b border-gray-100 text-[11px] text-gray-500">
            Arriving in {groups.length} deliveries
          </div>
          <div className="divide-y divide-gray-100">
            {groups.map(({ shop, entries }) => (
              <div key={shop?.id ?? 'unknown'} className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-gray-900 truncate">{shop?.name ?? 'Marketplace seller'}</div>
                  <div className="text-[10px] text-gray-500">
                    {entries.length} item{entries.length === 1 ? '' : 's'} · {shop?.location}
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-gray-900 shrink-0 bg-gray-50 border border-gray-200 rounded-full px-2 py-0.5">
                  {deliveryLabel(shop?.deliveryDays ?? 3)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Governorate" placeholder="Capital" />
          <Field label="Area" placeholder="Salmiya" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Block" placeholder="6" />
          <Field label="Street" placeholder="12" />
          <Field label="Building" placeholder="42" />
        </div>
        <Field label="Floor / Apartment (optional)" placeholder="Floor 3, Apt 4" />
      </div>
      <div className="mt-6">
        <div className="text-sm font-semibold text-gray-900 mb-3">Delivery option</div>
        <div className="space-y-2">
          <RadioCard checked={method === 'express'} onClick={() => setMethod('express')} title="4Sale Express" sub="Fastest window each seller offers" cost="Free" />
          <RadioCard checked={method === 'standard'} onClick={() => setMethod('standard')} title="Standard shipping" sub="Within each seller's delivery window" cost="Free" />
          <RadioCard checked={method === 'pickup'} onClick={() => setMethod('pickup')} title="Pickup from the seller" sub="Collect in store · ready same day" cost="Free" />
        </div>
      </div>
    </div>
  );
}

function PaymentStep() {
  const [method, setMethod] = useState<'knet' | 'card' | 'apple' | 'tabby'>('knet');
  return (
    <div>
      <h2 className="fraunces-tight text-2xl font-black mb-4 text-gray-900">How you'll pay</h2>
      <div className="space-y-2">
        <RadioCard checked={method === 'knet'} onClick={() => setMethod('knet')} title="KNET" sub="Kuwait's local debit network" cost="" />
        <RadioCard checked={method === 'card'} onClick={() => setMethod('card')} title="Credit or debit card" sub="Visa, Mastercard, Amex" cost="" />
        <RadioCard checked={method === 'apple'} onClick={() => setMethod('apple')} title="Apple Pay" sub="Confirm with Face ID" cost="" />
        <RadioCard checked={method === 'tabby'} onClick={() => setMethod('tabby')} title="Split with Tabby" sub="4 interest-free payments" cost="" />
      </div>

      {method === 'card' && (
        <div className="mt-4 space-y-3">
          <Field label="Card number" placeholder="•••• •••• •••• ••••" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Expiry" placeholder="MM / YY" />
            <Field label="CVV" placeholder="•••" />
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, placeholder, type = 'text' }: { label: string; placeholder?: string; type?: string }) {
  return (
    <label className="block">
      <div className="text-xs text-gray-500 font-medium mb-1.5">{label}</div>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full h-11 rounded-full border border-gray-200 bg-white px-4 text-sm outline-none focus:border-primary transition-colors placeholder:text-gray-400"
      />
    </label>
  );
}

function RadioCard({ checked, onClick, title, sub, cost }: any) {
  return (
    <button onClick={onClick} className={`w-full text-left rounded-2xl border transition-colors p-3.5 flex items-center gap-3 ${checked ? 'border-primary bg-primary/5' : 'border-gray-200 active:bg-gray-50'}`}>
      <span className={`w-5 h-5 rounded-full border-2 shrink-0 ${checked ? 'border-primary' : 'border-gray-300'} flex items-center justify-center`}>
        {checked && <span className="w-2 h-2 rounded-full bg-primary" />}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-gray-900">{title}</div>
        <div className="text-xs text-gray-500">{sub}</div>
      </div>
      {cost && <div className="text-sm tabular text-gray-900 font-medium">{cost}</div>}
    </button>
  );
}

function Confirmation({ onHome }: { onHome: () => void }) {
  const orderNo = '4S-' + Math.floor(Math.random() * 90000 + 10000);
  return (
    <div className="min-h-[85vh] pt-20 pb-24 px-6 flex flex-col justify-center max-w-[420px] mx-auto">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </motion.div>
      <div className="text-xs text-gray-500 mb-2">Order placed</div>
      <h1 className="fraunces-tight text-4xl font-black leading-[0.95] tracking-tightest text-gray-900">On its way</h1>
      <div className="mt-6 rounded-2xl border border-gray-100 divide-y divide-gray-100">
        <Info label="Order" value={<span className="tabular">{orderNo}</span>} />
        <Info label="Arrives" value="Tomorrow · 10am–1pm" />
        <Info label="Payment" value="KNET · confirmed" />
      </div>
      <p className="mt-4 text-sm text-gray-500">We've emailed a receipt. Track your order in your account any time.</p>
      <div className="mt-6 flex gap-2">
        <button onClick={onHome} className="btn-primary flex-1">Back to shop</button>
        <Link to="/account" className="btn-ghost flex-1">Track order</Link>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="px-4 py-3 flex items-center justify-between">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-sm font-semibold text-gray-900">{value}</div>
    </div>
  );
}

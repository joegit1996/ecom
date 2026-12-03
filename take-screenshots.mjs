import { chromium } from '/Users/joe/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const BASE = 'http://localhost:5173';
const OUT = '/Users/joe/ecommerce/screenshots';
if (!existsSync(OUT)) mkdirSync(OUT);

// Fix backdrop-blur causing white screenshots in headless
const BLUR_FIX = `
  * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
`;

async function shot(page, name, opts = {}) {
  const { scrollY = 0, clickSel, waitMs = 900 } = opts;
  if (scrollY) await page.evaluate(y => window.scrollTo(0, y), scrollY);
  if (clickSel) {
    await page.click(clickSel);
    await page.waitForTimeout(400);
  }
  await page.waitForTimeout(waitMs);
  await page.screenshot({
    path: join(OUT, `${name}.png`),
    clip: { x: 0, y: 0, width: 390, height: 844 },
  });
  console.log(`✓ ${name}.png`);
}

async function go(page, url, waitMs = 900) {
  await page.goto(`${BASE}${url}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(waitMs);
}

const browser = await chromium.launch({
  executablePath: '/Users/joe/Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell',
  headless: true,
});

const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

const page = await ctx.newPage();
await page.addInitScript(() => {
  // Prevent framer-motion from deferring animations
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (q) => ({
      matches: q === '(prefers-reduced-motion: reduce)' ? false : false,
      media: q, onchange: null,
      addListener: () => {}, removeListener: () => {},
      addEventListener: () => {}, removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

// Inject blur fix on every navigation
page.on('load', async () => {
  await page.addStyleTag({ content: BLUR_FIX }).catch(() => {});
});

// ── Home ──────────────────────────────────────────────────────────────────
await go(page, '/#/');
await shot(page, 'home');

// ── Search: results ───────────────────────────────────────────────────────
await go(page, '/#/search');
await page.fill('input[type="search"], input[placeholder*="earch"]', 'iPhone');
await page.waitForTimeout(600);
await shot(page, 'search-results');

// ── Search: empty ─────────────────────────────────────────────────────────
await go(page, '/#/search');
await page.fill('input[type="search"], input[placeholder*="earch"]', 'zzznothing');
await page.waitForTimeout(600);
await shot(page, 'search-empty');

// ── Category (phones) ─────────────────────────────────────────────────────
await go(page, '/#/c/phones');
await shot(page, 'category');

// ── Family (Apple) ────────────────────────────────────────────────────────
await go(page, '/#/f/apple');
await shot(page, 'family');

// ── PDP: hero ─────────────────────────────────────────────────────────────
await go(page, '/#/p/iphone-17-pro-max');
await shot(page, 'pdp-hero');

// ── PDP: config (scrolled to options) ────────────────────────────────────
await go(page, '/#/p/iphone-17-pro-max');
await shot(page, 'pdp-config', { scrollY: 500 });

// ── PDP: rich content (scrolled further) ─────────────────────────────────
await go(page, '/#/p/iphone-17-pro-max');
await shot(page, 'pdp-rich', { scrollY: 1100 });

// ── Brand page ────────────────────────────────────────────────────────────
await go(page, '/#/brand/apple');
await shot(page, 'brand');

// ── Brand pillars (scrolled) ──────────────────────────────────────────────
await go(page, '/#/brand/apple');
await shot(page, 'brand-pillars', { scrollY: 600 });

// ── Shop page ─────────────────────────────────────────────────────────────
await go(page, '/#/shop/apple');
await shot(page, 'shop');

// ── Shop grid (scrolled) ──────────────────────────────────────────────────
await go(page, '/#/shop/apple');
await shot(page, 'shop-grid', { scrollY: 400 });

// ── Deals ─────────────────────────────────────────────────────────────────
await go(page, '/#/deals');
await shot(page, 'deals');

// ── Cart ──────────────────────────────────────────────────────────────────
await go(page, '/#/cart');
await shot(page, 'cart');

// ── Cart summary (scrolled) ───────────────────────────────────────────────
await go(page, '/#/cart');
await shot(page, 'cart-summary', { scrollY: 300 });

// ── Checkout step 1 ───────────────────────────────────────────────────────
await go(page, '/#/checkout');
await shot(page, 'checkout');

// ── Checkout step 2 (delivery) ────────────────────────────────────────────
await go(page, '/#/checkout');
await page.waitForTimeout(300);
// Click Continue to advance to delivery step
await page.evaluate(() => {
  const btns = [...document.querySelectorAll('button')];
  const cont = btns.find(b => b.textContent.trim() === 'Continue');
  if (cont) cont.click();
});
await page.waitForTimeout(500);
await shot(page, 'checkout-delivery');

// ── Account ───────────────────────────────────────────────────────────────
await go(page, '/#/account');
await shot(page, 'account');

await browser.close();
console.log('\nAll screenshots saved to', OUT);

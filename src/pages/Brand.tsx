import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from '../lib/router';
import { products, families, categories, priceRange } from '../data/products';
import { PhoneArt } from '../components/PhoneArt';
import { BrandLogo } from '../components/BrandLogo';
import { ProductCard } from '../components/ProductCard';
import { FilterSheet, defaultFilters, Filters } from '../components/FilterSheet';
import { brandKey } from '../lib/brand';
import { formatKWD } from '../lib/cart';
import type { Product, Family } from '../data/types';

type PillarDef = { title: string; body: string; stat?: string; image?: string };
type StoryStat = { value: string; label: string };

type BrandTheme = {
  displayName: string;
  bg: string;
  fg: string;
  accent: string;
  tagline: string;
  hero: string;                    // headline
  heroImage?: string;              // override so hero isn't a specific product photo
  story: { title: string; body: string; image?: string; stats?: StoryStat[] };
  pillars: PillarDef[];
  editorialQuote?: { text: string; author: string };
};

const THEMES: Record<string, BrandTheme> = {
  apple: {
    displayName: 'Apple',
    bg: '#0a0a0a',
    fg: '#f5f5f7',
    accent: '#f5f5f7',
    tagline: 'Think different.',
    hero: 'Designed\nin California.',
    heroImage: '/img/story/iphone-17-pro-max/finishes.webp',
    story: {
      title: 'Hardware,\nsoftware,\nsilicon.\nOne roof.',
      body: 'That vertical integration is why the iPhone camera talks to the MacBook screen and why AirPods pair the moment you flip the case. The Kuwait experience is the same as the Cupertino one.',
      image: '/img/story/iphone-17-pro-max/unibody.webp',
      stats: [
        { value: '1976', label: 'Founded, Cupertino' },
        { value: '2.35B', label: 'Active devices, Jan 2025' },
        { value: '3000', label: 'Nits peak outdoor, iPhone 17' },
        { value: '8×', label: 'Optical-quality zoom, 17 Pro' },
      ],
    },
    pillars: [
      { title: 'Silicon', body: 'A-series and M-series chips designed in-house. Performance per watt no rival can match.', stat: 'A19 Pro', image: '/img/story/iphone-17-pro-max/vapor-chamber.webp' },
      { title: 'Ecosystem', body: 'Handoff, AirDrop, Universal Clipboard, Continuity Camera. Devices that finish each other\'s sentences.', stat: 'Continuity', image: '/img/story/iphone-17-pro-max/finishes.webp' },
      { title: 'Privacy', body: 'On-device Apple Intelligence. Your data never leaves the phone unless you say so.', stat: 'On-device AI', image: '/img/story/iphone-17-pro-max/ceramic-shield.webp' },
    ],
  },
  samsung: {
    displayName: 'Samsung',
    bg: '#1428A0',
    fg: '#ffffff',
    accent: '#7a8ea3',
    tagline: 'Do what you can\'t.',
    hero: 'Galaxy.\nSince 2010.',
    story: {
      title: 'One UI.\nEndless capability.',
      body: 'One UI 7 brings Galaxy AI to the whole S25 line-up. On the Ultra it pairs with a 200MP main camera, 100× Space Zoom and a built-in S Pen.',
      stats: [
        { value: '1938', label: 'Founded' },
        { value: '200MP', label: 'Wide sensor' },
        { value: '100×', label: 'Space Zoom' },
      ],
    },
    pillars: [
      { title: 'Galaxy AI', body: 'Circle to Search, Audio Eraser, Now Brief and Live Translate, built into One UI 7.', stat: 'One UI 7', image: '/img/story/galaxy-s25-ultra/circle-to-search.webp' },
      { title: 'Camera', body: '200MP wide, 50MP ultra-wide, 50MP 5× and 10MP 3× telephoto. 1× to 100× Space Zoom.', stat: '100×', image: '/img/story/galaxy-s25-ultra/nightography.webp' },
      { title: 'S Pen', body: 'Built into the titanium body. Write, sketch and select with precision.', stat: 'Built in', image: '/img/story/galaxy-s25-ultra/titanium.webp' },
    ],
  },
  google: {
    displayName: 'Google',
    bg: '#F4B400',
    fg: '#1a1614',
    accent: '#7a95b0',
    tagline: 'Made by Google.',
    hero: 'The AI\nphone.',
    heroImage: '/img/story/pixel-11-pro/hero.webp',
    story: {
      title: 'Gemini,\nbuilt in.',
      body: 'Pixel 11 Pro runs on Google Tensor G6 with Gemini Nano on the device, and gets 7 years of OS, security and Pixel Drop updates.',
      image: '/img/story/pixel-11-pro/lifestyle.webp',
      stats: [
        { value: '2016', label: 'First Pixel' },
        { value: 'Tensor G6', label: 'Google silicon' },
        { value: '7 yrs', label: 'OS updates' },
      ],
    },
    pillars: [
      { title: 'Tensor G6', body: 'Google\'s own chip, with the Titan M3 security coprocessor alongside.', stat: 'Tensor G6', image: '/img/story/pixel-11-pro/tensor.webp' },
      { title: 'Gemini', body: 'Gemini Nano runs on the phone. Gemini Live is a press of the power button away.', stat: 'On-device', image: '/img/story/pixel-11-pro/gemini.webp' },
      { title: 'Camera', body: 'A 50MP main camera and a 48MP 5× telephoto.', stat: '5× tele', image: '/img/story/pixel-11-pro/camera.webp' },
    ],
  },
  nothing: {
    displayName: 'Nothing',
    bg: '#0a0a0a',
    fg: '#f0eeeb',
    accent: '#f0eeeb',
    tagline: 'Design is not what you add.',
    hero: 'Nothing.\nOn purpose.',
    heroImage: '/img/story/nothing-phone-3/hero.webp',
    story: {
      title: 'A rear display\nmade of light.',
      body: 'Phone (3) replaces the Glyph light strips with the Glyph Matrix, a small LED display on the back for notifications, timers and a camera preview. It is paired with four 50MP cameras and a dedicated Essential Key.',
      image: '/img/story/nothing-phone-3/lifestyle.webp',
      stats: [
        { value: '2020', label: 'Founded, London' },
        { value: 'Carl Pei', label: 'Co-founder' },
      ],
    },
    pillars: [
      { title: 'Glyph Matrix', body: 'An LED display on the back. Glanceable notifications, timers and toys.', stat: 'Rear display', image: '/img/story/nothing-phone-3/glyph.webp' },
      { title: 'Essential Space', body: 'Press the Essential Key to capture a screenshot or voice note into an AI workspace.', stat: 'Essential Key', image: '/img/story/nothing-phone-3/essential.webp' },
      { title: 'Four 50MP', body: 'Main, periscope telephoto, ultra-wide and front cameras, all 50MP.', stat: '4× 50MP', image: '/img/story/nothing-phone-3/cameras.webp' },
    ],
  },
  oneplus: {
    displayName: 'OnePlus',
    bg: '#EB0028',
    fg: '#ffffff',
    accent: '#d8dfe2',
    tagline: 'Never settle.',
    hero: '100W.\n36 minutes.',
    heroImage: '/img/story/oneplus-13/hero.webp',
    story: {
      title: 'Fast, in every\npossible way.',
      body: 'OnePlus 13 charges to 100% in 36 minutes with 100W SUPERVOOC, or wirelessly at 50W with AIRVOOC. Inside: Snapdragon 8 Elite and a 6,000mAh silicon-carbon battery. The cameras carry OnePlus\'s fifth-generation Hasselblad tuning.',
      image: '/img/story/oneplus-13/lifestyle.webp',
      stats: [
        { value: '36 min', label: 'To 100%, 100W' },
        { value: '6,000', label: 'mAh, Si-C' },
        { value: 'Hasselblad', label: 'Camera tuning' },
      ],
    },
    pillars: [
      { title: '100W SUPERVOOC', body: 'A full charge in 36 minutes wired. 50W AIRVOOC wireless.', stat: '36 min', image: '/img/story/oneplus-13/charging.webp' },
      { title: 'Snapdragon 8 Elite', body: 'Qualcomm\'s flagship chip, with a 6,000mAh battery to back it.', stat: '8 Elite', image: '/img/story/oneplus-13/snapdragon.webp' },
      { title: 'Hasselblad', body: 'Fifth-generation Hasselblad Camera for Mobile, led by a 50MP Sony LYT-808 main sensor.', stat: 'Master Mode', image: '/img/story/oneplus-13/hasselblad.webp' },
    ],
  },
  xiaomi: {
    displayName: 'Xiaomi',
    bg: '#FF6900',
    fg: '#ffffff',
    accent: '#f3ede2',
    tagline: 'Innovation for everyone.',
    hero: 'Leica,\nfor everyone.',
    heroImage: '/img/story/xiaomi-15-ultra/hero.webp',
    story: {
      title: 'The camera-first\nflagship.',
      body: 'Xiaomi 15 Ultra pairs a Leica 23mm main camera on a 1-inch LYT-900 sensor with a 200MP periscope telephoto. An optional Photography Kit adds a shutter button and grip.',
      image: '/img/story/xiaomi-15-ultra/kit.webp',
      stats: [
        { value: '1 inch', label: 'LYT-900 sensor' },
        { value: '200MP', label: 'Periscope' },
        { value: 'Leica', label: 'Co-engineered' },
      ],
    },
    pillars: [
      { title: '1-inch LYT-900', body: 'A 50MP 1-inch-type main sensor behind a Leica Summilux f/1.63 lens.', stat: '1 inch', image: '/img/story/xiaomi-15-ultra/sensor.webp' },
      { title: '200MP tele', body: 'A 100mm periscope telephoto with a 200MP sensor.', stat: '200MP', image: '/img/story/xiaomi-15-ultra/portrait.webp' },
      { title: '90W HyperCharge', body: 'A 5,410mAh (typ) Xiaomi Surge battery, 90W wired and 80W wireless.', stat: '90W', image: '/img/story/xiaomi-15-ultra/phone.webp' },
    ],
  },
  honor: {
    displayName: 'Honor',
    bg: '#00B4E1',
    fg: '#ffffff',
    accent: '#efe9de',
    tagline: 'The AI-defined smartphone.',
    hero: 'AI-defined.',
    heroImage: '/img/story/honor-magic-7-pro/hero.webp',
    story: {
      title: 'The camera that\nfollows the light.',
      body: 'The Magic7 Pro\'s HONOR Falcon Camera uses a 50MP 1/1.3-inch main sensor and a 200MP telephoto with 3× optical zoom. Google Gemini is built in.',
      image: '/img/story/honor-magic-7-pro/telephoto.webp',
      stats: [
        { value: '200MP', label: '3× telephoto' },
        { value: '5,850', label: 'mAh (typ), Si-C' },
      ],
    },
    pillars: [
      { title: 'Falcon Camera', body: 'A 50MP main camera on a 1/1.3-inch sensor, f/1.4.', stat: '1/1.3"', image: '/img/story/honor-magic-7-pro/camera.webp' },
      { title: 'Gemini', body: 'Press and hold the power button to bring up Google Gemini.', stat: 'Gemini', image: '/img/story/honor-magic-7-pro/ai.webp' },
      { title: '5,850mAh', body: 'A silicon-carbon battery, 5,850mAh typical capacity.', stat: 'Si-C', image: '/img/story/honor-magic-7-pro/battery.webp' },
    ],
  },
};

/* ────────────────────────────────────────────────────────────
   PAGE
   ──────────────────────────────────────────────────────────── */
export function BrandPage({ slug }: { slug: string }) {
  const theme = THEMES[slug.toLowerCase()];
  if (!theme) return <div className="pt-32 px-6 text-center text-gray-500">Brand not found.</div>;

  const brandName = theme.displayName;
  const brandFamilies = families.filter(f => f.brand === brandName);
  const brandProducts = products.filter(p => p.brand === brandName);

  // Category tabs derived from the products this brand actually sells
  const activeCategoryIds = Array.from(new Set(brandProducts.map(p => p.category)));
  const categoryOptions = categories.filter(c => activeCategoryIds.includes(c.id));
  const [categoryId, setCategoryId] = useState<string>('all'); // 'all' or category id

  return (
    <div>
      <BrandHero theme={theme} productCount={brandProducts.length} familyCount={brandFamilies.length} />
      <ShowcaseBlock theme={theme} products={brandProducts} />
      <FamiliesBlock brandName={brandName} families={brandFamilies} />
      <StoryBlock theme={theme} />
      <PillarsBlock theme={theme} />
      <BrowseBlock
        brandName={brandName}
        brandProducts={brandProducts}
        categoryOptions={categoryOptions}
        categoryId={categoryId}
        setCategoryId={setCategoryId}
      />
      {theme.editorialQuote && <QuoteBlock theme={theme} />}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   HERO
   ──────────────────────────────────────────────────────────── */
function BrandHero({ theme, productCount, familyCount }: { theme: BrandTheme; productCount: number; familyCount: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[56svh] overflow-hidden" style={{ backgroundColor: theme.bg, color: theme.fg }}>
      <motion.div style={{ scale }} className="absolute inset-0">
        {theme.heroImage ? (
          <>
            <img src={theme.heroImage} alt={theme.displayName} className="absolute inset-0 w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 35%, transparent, ${theme.bg} 78%)` }} />
          </>
        ) : (
          <PhoneArt bg={theme.bg} fg={theme.accent} accent={theme.accent} brand={brandKey(theme.displayName)} variant="monolith" animated className="w-full h-full" />
        )}
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <motion.div style={{ y, opacity }} className="relative z-10 min-h-[56svh] flex flex-col justify-end p-5 pt-20 pb-6">
        <div className="mb-2">
          <BrandLogo brand={theme.displayName} className="h-7 w-20" style={{ color: theme.fg }} />
        </div>
        <div className="text-[11px] font-semibold opacity-85 mb-1.5">{theme.tagline}</div>
        <h1 className="fraunces-tight font-black leading-[0.88] tracking-tightest text-[clamp(2.4rem,10vw,4.2rem)] whitespace-pre-line">
          {theme.hero}
        </h1>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold opacity-85">
          <span className="tabular">{productCount} product{productCount === 1 ? '' : 's'}</span>
          {familyCount > 0 && <><span className="opacity-50">·</span><span className="tabular">{familyCount} famil{familyCount === 1 ? 'y' : 'ies'}</span></>}
        </div>
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   SHOWCASE — horizontal snap-scroll of product tiles
   ──────────────────────────────────────────────────────────── */
function ShowcaseBlock({ theme, products: brandProducts }: { theme: BrandTheme; products: Product[] }) {
  if (!brandProducts.length) return null;
  return (
    <section className="py-6" style={{ backgroundColor: theme.bg, color: theme.fg }}>
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-5 pb-2 snap-x snap-mandatory">
        {brandProducts.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.06, ease: [0.25, 1, 0.5, 1] }}
            className="shrink-0 snap-start w-[78%] max-w-[320px]"
          >
            <Link to={`/p/${p.id}`} className="block active:scale-[0.99] transition-transform">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl" style={{ backgroundColor: p.media.bg }}>
                <PhoneArt
                  bg={p.media.bg}
                  fg={p.media.fg}
                  accent={p.media.accent}
                  image={p.media.image}
                  brand={brandKey(p.brand)}
                  variant="monolith"
                  className="w-full h-full"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent" />
                {p.badges?.[0] && (
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-900 text-[10px] px-2 py-0.5 font-semibold rounded-full">
                    {p.badges[0]}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="fraunces-tight text-xl font-black leading-tight">{p.name}</div>
                  <div className="mt-1 text-xs tabular font-semibold opacity-95">{formatKWD(p.price)}</div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   FAMILIES
   ──────────────────────────────────────────────────────────── */
function FamiliesBlock({ brandName, families: brandFamilies }: { brandName: string; families: Family[] }) {
  if (!brandFamilies.length) return null;
  return (
    <section className="py-8 bg-gray-50 border-t border-gray-100">
      <div className="px-4 mb-3">
        <h2 className="text-lg font-bold text-gray-900">Families</h2>
        <p className="text-xs text-gray-500 mt-1">{brandFamilies.length} famil{brandFamilies.length === 1 ? 'y' : 'ies'} from {brandName}</p>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-4">
        {brandFamilies.map((f) => {
          const firstImage = products.find(p => p.familyId === f.id)?.media.image;
          return (
            <Link to={`/f/${f.id}`} key={f.id} className="shrink-0 w-[72%] max-w-[300px] active:scale-[0.99] transition-transform">
              <div className="rounded-2xl overflow-hidden bg-white border border-gray-100">
                <div className="relative aspect-[4/5]" style={{ backgroundColor: f.heroPalette[0] }}>
                  <PhoneArt bg={f.heroPalette[0]} fg={f.heroPalette[1]} accent="#0062FF" brand={brandKey(f.brand)} image={firstImage} alt={f.name} variant={f.heroArtwork} className="w-full h-full" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
                    <div className="fraunces-tight text-2xl font-black leading-none">{f.name}</div>
                    <div className="text-xs mt-1.5 opacity-90">{f.tagline}</div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   STORY — editorial: full-bleed image band + oversized headline + stat grid
   ──────────────────────────────────────────────────────────── */
function StoryBlock({ theme }: { theme: BrandTheme }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bandScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const bandY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const headY = useTransform(scrollYProgress, [0, 1], [40, -20]);
  const stats = theme.story.stats ?? [];

  return (
    <section ref={ref} className="bg-white">
      {theme.story.image && (
        <div className="relative aspect-[16/9] overflow-hidden">
          <motion.img
            src={theme.story.image}
            alt=""
            style={{ scale: bandScale, y: bandY }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${theme.bg}22 100%)` }} />
        </div>
      )}

      <div className="relative px-5 pt-12 pb-14">
        <div className="text-[11px] font-semibold text-primary mb-3">The story</div>
        <motion.h2
          style={{ y: headY }}
          className="fraunces-tight font-black leading-[0.88] tracking-tightest text-[clamp(2.4rem,11vw,4.2rem)] text-gray-900 whitespace-pre-line"
        >
          {theme.story.title}
        </motion.h2>
        <p className="mt-6 text-[15px] text-gray-600 leading-relaxed max-w-[46ch]">{theme.story.body}</p>

        {stats.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-gray-100 pt-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="fraunces-tight text-3xl font-black leading-none tabular text-gray-900">{s.value}</div>
                <div className="text-[12px] font-medium text-gray-500 mt-1.5">{s.label}</div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   PILLARS — horizontal snap of tall, image-backed number cards
   ──────────────────────────────────────────────────────────── */
function PillarsBlock({ theme }: { theme: BrandTheme }) {
  return (
    <section className="py-12" style={{ backgroundColor: theme.bg, color: theme.fg }}>
      <div className="px-5 mb-4 flex items-baseline justify-between gap-4">
        <div>
          <div className="text-[11px] opacity-70 font-semibold mb-1.5">What defines it</div>
          <h2 className="fraunces-tight text-3xl font-black tracking-tight">{theme.displayName}, in three.</h2>
        </div>
        <div className="text-[11px] opacity-60 tabular shrink-0">{String(theme.pillars.length).padStart(2, '0')} chapters</div>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-5 snap-x snap-mandatory">
        {theme.pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
            className="shrink-0 snap-start w-[80%] max-w-[320px]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl" style={{ backgroundColor: `${theme.fg}10` }}>
              {p.image ? (
                <img src={p.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-55" />
              ) : (
                <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 20%, ${theme.fg}25, transparent 60%), linear-gradient(160deg, ${theme.fg}12, transparent 70%)` }} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-start justify-between text-white">
                <div className="fraunces-tight text-4xl font-black tabular opacity-60 leading-none">
                  {String(i + 1).padStart(2, '0')}
                </div>
                {p.stat && (
                  <div className="text-[11px] font-semibold opacity-80 pt-1.5 max-w-[10ch] text-right leading-tight">{p.stat}</div>
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="fraunces-tight text-3xl font-black leading-none tracking-tight">{p.title}</div>
                <p className="mt-2.5 text-sm leading-snug opacity-90 max-w-[28ch]">{p.body}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   BROWSE — category chips + sticky sort/filter + product grid
   ──────────────────────────────────────────────────────────── */
type CategoryOption = { id: string; name: string; count: number; accent: string };

const COLOR_ALIAS: Record<string, string[]> = {
  Black: ['black', 'obsidian', 'midnight', 'eclipse', 'lunar'],
  White: ['white', 'porcelain', 'starlight', 'arctic', 'silver'],
  Titanium: ['titanium', 'desert', 'sand'],
  Blue: ['blue', 'bay', 'ocean', 'breeze', 'moonstone', 'sky'],
  Green: ['jade', 'sage', 'green'],
  Violet: ['violet', 'purple', 'lavender'],
};

function BrowseBlock({
  brandName, brandProducts, categoryOptions, categoryId, setCategoryId,
}: {
  brandName: string;
  brandProducts: Product[];
  categoryOptions: CategoryOption[];
  categoryId: string;
  setCategoryId: (id: string) => void;
}) {
  const [filters, setFilters] = useState<Filters>(defaultFilters(priceRange[0], priceRange[1]));
  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = brandProducts;
    if (categoryId !== 'all') list = list.filter(p => p.category === categoryId);
    if (filters.inStock) list = list.filter(p => p.inStock);
    list = list.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);
    if (filters.colors.length) {
      list = list.filter(p =>
        p.colors.some(c => {
          const nameLc = c.name.toLowerCase();
          return filters.colors.some(sel => COLOR_ALIAS[sel]?.some(k => nameLc.includes(k)));
        })
      );
    }
    if (filters.storages.length) {
      list = list.filter(p => p.storage.some(s => filters.storages.includes(s.size)));
    }
    switch (filters.sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'newest': list = [...list].sort((a, b) => (b.badges?.includes('New') ? 1 : 0) - (a.badges?.includes('New') ? 1 : 0)); break;
    }
    return list;
  }, [filters, brandProducts, categoryId]);

  const activeFilterCount = filters.colors.length + filters.storages.length + (filters.inStock ? 1 : 0)
    + (filters.priceMin !== priceRange[0] || filters.priceMax !== priceRange[1] ? 1 : 0);

  const showCategoryChips = categoryOptions.length > 1;

  return (
    <section className="bg-gray-50 border-t border-gray-100">
      <div className="px-4 pt-6 pb-2 flex items-baseline justify-between">
        <h2 className="text-lg font-bold text-gray-900">Shop {brandName}</h2>
        <div className="text-xs text-gray-500 tabular">{filtered.length} of {brandProducts.length}</div>
      </div>

      {/* Category chips */}
      {showCategoryChips && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-touch px-4 pb-3">
          <CategoryChip
            active={categoryId === 'all'}
            onClick={() => setCategoryId('all')}
            label="All"
            count={brandProducts.length}
          />
          {categoryOptions.map(c => (
            <CategoryChip
              key={c.id}
              active={categoryId === c.id}
              onClick={() => setCategoryId(c.id)}
              label={c.name}
              count={brandProducts.filter(p => p.category === c.id).length}
            />
          ))}
        </div>
      )}

      {/* Sticky sort/filter bar */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-md border-y border-gray-100">
        <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSheetOpen(true)}
            className="shrink-0 flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-gray-200 bg-white text-xs font-semibold active:bg-gray-50 transition-colors"
          >
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M2 4h12M4 8h8M6 12h4" strokeLinecap="round" />
            </svg>
            Filter
            {activeFilterCount > 0 && (
              <span className="tabular bg-primary text-white rounded-full px-1.5 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] ml-0.5">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="shrink-0 relative">
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value as any })}
              className="h-9 pl-3.5 pr-8 rounded-full border border-gray-200 bg-white text-xs font-semibold appearance-none focus:outline-none focus:border-primary cursor-pointer"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M2 4l4 4 4-4%27 stroke=%27%23021442%27 stroke-width=%271.5%27 fill=%27none%27 stroke-linecap=%27round%27/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Sort: Price, low to high</option>
              <option value="price-desc">Sort: Price, high to low</option>
              <option value="rating">Sort: Highest rated</option>
            </select>
          </div>

          <button
            onClick={() => setFilters({ ...filters, inStock: !filters.inStock })}
            className={`shrink-0 h-9 px-3.5 rounded-full text-xs font-semibold border transition-colors ${
              filters.inStock ? 'bg-primary text-white border-primary' : 'bg-white text-gray-900 border-gray-200 active:bg-gray-50'
            }`}
          >
            In stock
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="px-4 pt-4 pb-8">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <div className="fraunces-tight text-xl font-bold mb-2">No matches</div>
            <p className="text-sm text-gray-500 mb-5">Try clearing a filter or a different category</p>
            <button
              onClick={() => { setFilters(defaultFilters(priceRange[0], priceRange[1])); setCategoryId('all'); }}
              className="btn-primary"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} variant="rounded" index={i} />)}
          </div>
        )}
      </div>

      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        filters={filters}
        setFilters={setFilters}
        min={priceRange[0]}
        max={priceRange[1]}
        count={filtered.length}
      />
    </section>
  );
}

function CategoryChip({ active, onClick, label, count }: { active: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold transition-colors ${
        active ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-200 active:bg-gray-50'
      }`}
    >
      {label}
      <span className={`tabular text-[10px] ${active ? 'opacity-70' : 'text-gray-500'}`}>{count}</span>
    </button>
  );
}

/* ────────────────────────────────────────────────────────────
   QUOTE + SHOP BACK
   ──────────────────────────────────────────────────────────── */
function QuoteBlock({ theme }: { theme: BrandTheme }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [0, 1, 1]);
  return (
    <section ref={ref} className="py-14 px-5" style={{ backgroundColor: theme.bg, color: theme.fg }}>
      <motion.div style={{ opacity }}>
        <blockquote className="fraunces-tight text-2xl leading-tight tracking-tight max-w-[24ch]">{theme.editorialQuote!.text}</blockquote>
        <div className="mt-4 text-xs opacity-70 font-medium">{theme.editorialQuote!.author}</div>
      </motion.div>
    </section>
  );
}


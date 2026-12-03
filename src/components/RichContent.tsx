import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import type { RichBlock, Variant } from '../data/types';
import { PhoneArt, PACKSHOT_BG, isPackshot } from './PhoneArt';

type Media = { bg: string; fg: string; accent?: string; brand?: any; image?: string };

/**
 * `colors` feeds the finishes carousel with the real colour line-up and its
 * official shots. `productHero={false}` is for the product page, which already
 * shows the packshot at the top, so a hero without its own editorial image
 * renders as a type-led chapter instead of repeating the same photo.
 */
export function RichSection({ block, media, colors, productHero = true }: { block: RichBlock; media: Media; colors?: Variant[]; productHero?: boolean }) {
  switch (block.kind) {
    case 'hero': return <HeroBlock b={block} media={media} productHero={productHero} />;
    case 'sticky': return <StickyBlock b={block} media={media} />;
    case 'parallax': return <ParallaxBlock b={block} media={media} />;
    case 'feature': return <FeatureBlock b={block} media={media} />;
    case 'compare': return <CompareBlock b={block} />;
    case 'video': return <VideoBlock b={block} media={media} />;
    case 'variantShow': return <VariantShowBlock b={block} media={media} colors={colors} />;
    case 'quote': return <QuoteBlock b={block} />;
  }
}

/* ─── HERO — full-viewport chapter with product image ─── */
function HeroBlock({ b, media, productHero }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Editorial photo supplied for this chapter: full-bleed, dark scrim, white type.
  const photo: string | undefined = b.image ?? (media?.image && !isPackshot(media.image) ? media.image : undefined);

  if (!photo && isPackshot(media?.image)) {
    // Packshot on the studio grey, type underneath. Never cropped or darkened.
    if (productHero) {
      return (
        <section ref={ref} className="relative overflow-hidden pt-8 pb-12" style={{ backgroundColor: PACKSHOT_BG, color: '#021442' }}>
          <motion.div style={{ scale }} className="relative h-[44svh] mx-6">
            <img src={media.image} alt={b.eyebrow} decoding="async" className="absolute inset-0 w-full h-full object-contain" />
          </motion.div>
          <motion.div style={{ y, opacity }} className="relative px-5 mt-8">
            <div className="text-xs font-semibold text-primary mb-2">{b.eyebrow}</div>
            <h1 className="fraunces-tight font-black leading-[0.9] tracking-tightest text-[clamp(2.5rem,11vw,4.5rem)] whitespace-pre-line">{b.title}</h1>
            <p className="mt-3 text-sm max-w-[36ch] leading-snug text-gray-600">{b.sub}</p>
          </motion.div>
        </section>
      );
    }
    // Product page: the packshot is already on screen above, so lead with type.
    return (
      <section ref={ref} className="relative overflow-hidden px-5 pt-16 pb-14" style={{ backgroundColor: b.palette[0], color: b.palette[2] || '#ffffff' }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at 85% 0%, ${b.palette[1]}55, transparent 60%)` }} />
        <motion.div style={{ y, opacity }} className="relative">
          <div className="text-xs font-semibold opacity-80 mb-3">{b.eyebrow}</div>
          <h2 className="fraunces-tight font-black leading-[0.9] tracking-tightest text-[clamp(2.5rem,11vw,4.5rem)] whitespace-pre-line">{b.title}</h2>
          <p className="mt-4 text-sm max-w-[36ch] leading-snug opacity-85">{b.sub}</p>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className="relative min-h-[78svh] flex items-end overflow-hidden"
      style={{ backgroundColor: b.palette[0], color: b.palette[2] || '#ffffff' }}
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        {photo ? (
          <img src={photo} alt="" decoding="async" className="w-full h-full object-cover" />
        ) : (
          <PhoneArt bg={b.palette[0]} fg={b.palette[1]} accent={media?.accent} brand={media?.brand} variant={b.artwork} animated className="w-full h-full" />
        )}
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <motion.div style={{ y, opacity }} className="relative z-10 w-full px-5 pb-8 pt-16">
        <div className="text-xs font-semibold opacity-85 mb-2">{b.eyebrow}</div>
        <h1 className="fraunces-tight font-black leading-[0.9] tracking-tightest text-[clamp(2.5rem,11vw,4.5rem)] whitespace-pre-line">
          {b.title}
        </h1>
        <p className="mt-3 text-sm max-w-[36ch] leading-snug font-light opacity-90">{b.sub}</p>
      </motion.div>
      <motion.div
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] opacity-70"
      >
        Scroll
      </motion.div>
    </section>
  );
}

/* ─── STICKY — chaptered story. Each step is its own full-bleed photo hero. ─── */
function StickyBlock({ b, media }: any) {
  const steps = b.steps as { title: string; body: string; image?: string }[];
  return (
    <div>
      {steps.map((s, i) => (
        <StepChapter
          key={i}
          step={s}
          index={i}
          anchor={b.anchorLabel}
          palette={b.palette}
          media={media}
        />
      ))}
    </div>
  );
}

function StepChapter({ step, index, anchor, palette, media }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Parallax: image scale + rise, text rises later
  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -20]);

  // Alternate composition per chapter: text-bottom / text-top-with-photo-focus
  const align = index % 2 === 0 ? 'end' : 'start';

  // Each chapter needs its own editorial photo. A packshot would be cropped by
  // object-cover, so chapters without one fall back to the illustration.
  const heroImage: string | undefined = step.image ?? (isPackshot(media?.image) ? undefined : media?.image);

  return (
    <section
      ref={ref}
      className="relative min-h-[85svh] overflow-hidden flex flex-col"
      style={{ backgroundColor: palette[0], color: palette[1], justifyContent: align === 'end' ? 'flex-end' : 'flex-start' }}
    >
      {/* Full-bleed real photo backdrop */}
      {heroImage ? (
        <motion.div style={{ scale: imgScale, y: imgY }} className="absolute inset-0">
          <img src={heroImage} alt={step.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
        </motion.div>
      ) : (
        <div className="absolute inset-0 opacity-40">
          <PhoneArt bg={palette[0]} fg={palette[1]} brand={media?.brand} variant="orbit" className="w-full h-full" />
        </div>
      )}

      {/* Dramatic scrim — heavier on the text side */}
      <div
        className="absolute inset-0"
        style={{
          background: align === 'end'
            ? 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 40%, transparent 75%)'
            : 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 40%, transparent 75%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 p-5 pt-24 pb-12 max-w-[560px]"
        role="group"
      >
        <div className="text-[10px] font-semibold uppercase-off tracking-normal opacity-75 mb-3">{anchor}</div>
        <h3 className="fraunces-tight font-black leading-[0.85] tracking-tightest text-[clamp(3rem,14vw,5.5rem)] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">
          {step.title}
        </h3>
        <p className="mt-4 text-base opacity-90 leading-snug max-w-[36ch] font-light text-white">{step.body}</p>
      </motion.div>
    </section>
  );
}

/* ─── PARALLAX — full-bleed photo hero with copy overlay ─── */
function ParallaxBlock({ b, media }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const fgY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const photo: string | undefined = b.image ?? (isPackshot(media?.image) ? undefined : media?.image);

  return (
    <section
      ref={ref}
      className="relative min-h-[70svh] overflow-hidden"
      style={{ backgroundColor: b.palette[0] }}
    >
      {photo ? (
        <>
          <motion.div style={{ scale, y }} className="absolute inset-0">
            <img src={photo} alt={b.caption} loading="lazy" decoding="async" className="w-full h-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-black/15" />
        </>
      ) : (
        <>
          <motion.div style={{ y }} className="absolute inset-0 opacity-50">
            <PhoneArt bg={b.palette[0]} fg={b.palette[1]} variant="wave" className="w-full h-full" />
          </motion.div>
          <motion.div style={{ y: fgY }} className="absolute inset-0 flex items-center justify-center">
            <PhoneArt bg="transparent" fg={b.palette[1]} brand={media?.brand} variant="monolith" className="w-[55%] h-full" />
          </motion.div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      <div className="relative z-10 min-h-[70svh] flex flex-col justify-end px-5 pb-12" style={{ color: '#ffffff' }}>
        <div className="text-[10px] font-semibold opacity-80 mb-3">{b.eyebrow ?? 'Highlight'}</div>
        <h2 className="fraunces-tight font-black leading-[0.9] tracking-tightest text-[clamp(2rem,9vw,3.5rem)] max-w-[20ch]">
          {b.title}
        </h2>
        <p className="mt-4 text-xs opacity-80 max-w-[42ch]">{b.caption}</p>
      </div>
    </section>
  );
}

/* ─── FEATURE — copy chapter + dramatic stat below ─── */
function FeatureBlock({ b, media }: any) {
  const isLight = b.palette[0] === '#f5efe4' || b.palette[0] === '#ffffff';
  const textColor = isLight ? '#021442' : '#ffffff';
  const accent = b.palette[1] || '#0062FF';
  return (
    <>
      <section className="pt-14 pb-8 px-5" style={{ backgroundColor: b.palette[0], color: textColor }}>
        <div className="text-xs font-semibold mb-3 opacity-70">{b.eyebrow}</div>
        <h2 className="fraunces-tight font-black tracking-tightest leading-[0.9] text-[clamp(2rem,9vw,3.5rem)] whitespace-pre-line">{b.title}</h2>
        <p className="mt-4 text-base max-w-[38ch] font-light leading-relaxed opacity-90">{b.body}</p>
      </section>
      {b.stat && <StatFeature value={b.stat.value} label={b.stat.label} bg={accent} />}
    </>
  );
}

function StatFeature({ value, label, bg }: { value: string; label: string; bg: string }) {
  const match = value.match(/^([\d.,]+[×x+]?)\s*(.*)$/);
  const number = match ? match[1] : value;
  const unit = match ? match[2] : '';

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: bg, color: '#ffffff' }}>
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(circle at 85% 15%, rgba(255,255,255,0.18), transparent 55%)' }}
      />
      <motion.div
        initial={{ opacity: 0.4, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="relative px-5 py-14"
      >
        <div className="flex items-baseline gap-2 flex-wrap">
          <div className="fraunces-tight font-black leading-[0.82] tabular tracking-tighter" style={{ fontSize: 'clamp(6rem, 32vw, 12rem)' }}>
            {number}
          </div>
          {unit && <div className="text-3xl font-light opacity-90 self-end mb-3">{unit}</div>}
        </div>
        <div className="mt-6 flex items-center gap-3">
          <div className="w-8 h-px bg-white/60" />
          <div className="text-sm opacity-90 font-medium max-w-[28ch] leading-snug">{label}</div>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── COMPARE ─── */
function CompareBlock({ b }: any) {
  return (
    <section className="py-12 px-5" style={{ backgroundColor: b.palette[0], color: b.palette[1] }}>
      <h2 className="fraunces-tight font-black text-[clamp(1.75rem,6vw,2.5rem)] leading-tight tracking-tight max-w-[18ch] mb-6">{b.title}</h2>
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: `${b.palette[1]}22`, background: `${b.palette[1]}05` }}>
        {b.rows.map((r: any, i: number) => (
          <div
            key={i}
            className="grid grid-cols-[1fr_1fr] gap-3 p-4"
            style={{ borderTop: i > 0 ? `1px solid ${b.palette[1]}12` : undefined }}
          >
            <div>
              <div className="text-[11px] font-semibold opacity-60 mb-1">{r.label}</div>
              <div className="fraunces-tight text-lg font-bold leading-tight">{r.ours}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold opacity-60 mb-1">Compared to</div>
              <div className="fraunces-tight text-sm opacity-60 leading-tight">{r.theirs}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── VIDEO — dramatic full-bleed placeholder with poster ─── */
function VideoBlock({ b, media }: any) {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: b.palette[0], color: b.palette[1] }}>
      <div className="relative aspect-[4/5] w-full">
        {b.image ? (
          <img src={b.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <PhoneArt bg={b.palette[0]} fg={b.palette[1]} brand={media?.brand} variant="prism" className="w-full h-full" />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <button className="w-20 h-20 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center active:scale-95 transition-transform shadow-2xl">
            <svg viewBox="0 0 24 24" className="w-8 h-8 ml-1 text-gray-900" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
          </button>
          <span className="text-[11px] tabular font-semibold text-white/90">Play film · {b.runtime}</span>
        </div>
        <div className="absolute bottom-4 left-5 right-5 text-[11px] text-white/85 max-w-[42ch]">{b.caption}</div>
      </div>
    </section>
  );
}

/* ─── VARIANT SHOW — horizontal carousel of the real finishes ─── */
function VariantShowBlock({ b, media, colors }: { b: any; media: Media; colors?: Variant[] }) {
  // Real colour line-up when the page passes it; otherwise the swatch-only fallback.
  const swatches: { name: string; hex: string; image?: string }[] =
    colors && colors.length ? colors : getSwatches(b);

  return (
    <section className="py-12" style={{ backgroundColor: b.palette[0], color: b.palette[1] }}>
      <div className="px-5 mb-6">
        <h2 className="fraunces-tight font-black text-[clamp(1.75rem,6vw,2.5rem)] leading-tight tracking-tight max-w-[20ch] whitespace-pre-line">
          {b.title}
        </h2>
        {swatches.length > 1 && <div className="mt-2 text-xs opacity-60">Swipe to see all {swatches.length}</div>}
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-touch px-5 scroll-px-5 snap-x snap-mandatory">
        {swatches.map(s => (
          <div key={s.name} className="shrink-0 w-[72%] max-w-[300px] snap-start">
            <div className="aspect-[3/4] relative overflow-hidden rounded-2xl" style={{ backgroundColor: s.image ? PACKSHOT_BG : s.hex }}>
              {s.image ? (
                <img src={s.image} alt={s.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-contain p-6" />
              ) : (
                <PhoneArt bg={s.hex} fg={tintFor(s.hex)} brand={media?.brand} variant="monolith" className="w-full h-full" />
              )}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: s.hex, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.15)' }} />
              <div className="text-sm font-semibold">{s.name}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function getSwatches(b: any): { hex: string; name: string }[] {
  // Fallback only, for pages that don't pass a colour line-up.
  if (/titanium/i.test(b.title)) {
    return [
      { hex: '#8e9fbc', name: 'Titanium Silverblue' },
      { hex: '#4a4a4d', name: 'Titanium Black' },
      { hex: '#b3ab9e', name: 'Titanium Gray' },
      { hex: '#d9d9d6', name: 'Titanium Whitesilver' },
    ];
  }
  return [];
}

function tintFor(hex: string): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.5 ? '#7a7c80' : '#efe9de';
}

/* ─── QUOTE — big pull-quote ─── */
function QuoteBlock({ b }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <section ref={ref} className="py-16 px-5" style={{ backgroundColor: b.palette[0], color: b.palette[1] }}>
      <div className="text-[10px] font-semibold opacity-60 mb-4">Reviews</div>
      <motion.blockquote
        initial={{ opacity: 0.4 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="fraunces-tight text-[clamp(1.75rem,7vw,2.75rem)] leading-tight tracking-tight max-w-[24ch]"
      >
        {b.text}
      </motion.blockquote>
      <div className="mt-6 text-xs opacity-70 font-medium">{b.author}</div>
    </section>
  );
}

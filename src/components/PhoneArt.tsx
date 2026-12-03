import { motion } from 'framer-motion';

type Brand = 'apple' | 'samsung' | 'google' | 'nothing' | 'oneplus' | 'xiaomi' | 'honor' | 'generic';

type Props = {
  bg: string;
  fg: string;
  accent?: string;
  brand?: Brand;
  variant?: 'device' | 'aurora' | 'grid' | 'wave' | 'monolith' | 'prism' | 'orbit';
  className?: string;
  animated?: boolean;
  screen?: 'off' | 'lockscreen';
  /** Real product photo path (e.g. /img/story/iphone-17-pro-max/unibody.webp). If set,
   *  renders the photo layered over the tinted background instead of the
   *  brand-accurate SVG illustration. */
  image?: string;
  /** Alt text for the real image */
  alt?: string;
  /** CSS padding around an official packshot, to keep it clear of overlays. */
  packshotPadding?: string;
};

export const isPackshot = (src?: string) => !!src?.startsWith('/img/products/');

/**
 * Product imagery. Official manufacturer packshots (public/img/products/) are
 * preferred and shown on a neutral studio background. Products without one fall
 * back to brand-recognisable illustrations that signal "this is an iPhone /
 * Galaxy / Pixel / …" through camera arrangement and body geometry.
 *
 * The packshots are manufacturer marketing images, fine for this prototype.
 * For a live store, replace them with images supplied by the merchants or
 * distributors, who hold the rights to use them.
 */

function bodyPath(cx: number, cy: number, w: number, h: number, r: number) {
  const x = cx - w / 2;
  const y = cy - h / 2;
  return `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y} Z`;
}

function PhoneBody({ fg, w, h, cx = 100, cy = 100, r }: { fg: string; w: number; h: number; cx?: number; cy?: number; r: number }) {
  return (
    <>
      {/* Subtle rim highlight */}
      <path d={bodyPath(cx, cy + 1, w, h, r)} fill="rgba(0,0,0,0.18)" />
      <path d={bodyPath(cx, cy, w, h, r)} fill={fg} />
      {/* Inner border for subtle depth */}
      <path d={bodyPath(cx, cy, w - 2, h - 2, r - 1)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.4" />
    </>
  );
}

/* Cameras per brand — proportions inspired by real product design language */
function AppleCameras({ cx = 100, cy = 100, w = 90 }: { cx?: number; cy?: number; w?: number }) {
  // Square camera bump top-left with 3 lenses in a triangle
  const bx = cx - w / 2 + 5;
  const by = cy - 78;
  const box = w * 0.36;
  return (
    <g>
      <rect x={bx} y={by} width={box} height={box} rx={box * 0.28} fill="rgba(0,0,0,0.45)" />
      <rect x={bx + 1} y={by + 1} width={box - 2} height={box - 2} rx={box * 0.24} fill="rgba(255,255,255,0.03)" />
      {/* 3 lenses in triangle */}
      <LensCluster
        centers={[[bx + box * 0.28, by + box * 0.28], [bx + box * 0.72, by + box * 0.28], [bx + box * 0.28, by + box * 0.72]]}
        r={box * 0.14}
      />
      {/* Flash */}
      <circle cx={bx + box * 0.72} cy={by + box * 0.72} r={box * 0.06} fill="rgba(255,255,255,0.6)" />
      {/* LiDAR */}
      <circle cx={bx + box * 0.86} cy={by + box * 0.5} r={box * 0.06} fill="rgba(0,0,0,0.65)" />
    </g>
  );
}

function SamsungCameras({ cx = 100, cy = 100 }: { cx?: number; cy?: number }) {
  // Vertical strip of 4 individual lens rings on the top-left
  const x = cx - 32;
  const y = cy - 72;
  return (
    <g>
      {[0, 1, 2, 3].map(i => (
        <g key={i} transform={`translate(0, ${i * 14})`}>
          <circle cx={x} cy={y} r={5.5} fill="rgba(0,0,0,0.6)" />
          <circle cx={x} cy={y} r={4.5} fill="rgba(0,0,0,0.85)" />
          <circle cx={x} cy={y} r={2} fill="rgba(255,255,255,0.15)" />
        </g>
      ))}
      {/* Flash */}
      <rect x={x + 10} y={y} width={4} height={4} rx={1} fill="rgba(255,240,180,0.7)" />
    </g>
  );
}

function PixelCameras({ cx = 100, cy = 100, w = 90 }: { cx?: number; cy?: number; w?: number }) {
  // Signature Pixel horizontal camera bar spanning nearly full width
  const bar = w - 12;
  const barX = cx - bar / 2;
  const barY = cy - 74;
  return (
    <g>
      <rect x={barX} y={barY} width={bar} height={14} rx={7} fill="rgba(0,0,0,0.65)" />
      <rect x={barX + 6} y={barY + 3} width={8} height={8} rx={4} fill="rgba(0,0,0,0.9)" />
      <circle cx={barX + 10} cy={barY + 7} r={2.5} fill="rgba(80,120,200,0.6)" />
      <rect x={barX + 18} y={barY + 3} width={8} height={8} rx={4} fill="rgba(0,0,0,0.9)" />
      <circle cx={barX + 22} cy={barY + 7} r={2.5} fill="rgba(80,120,200,0.6)" />
      <rect x={bar + barX - 12} y={barY + 4} width={6} height={6} rx={1.5} fill="rgba(255,240,180,0.55)" />
    </g>
  );
}

function NothingCameras({ cx = 100, cy = 100 }: { cx?: number; cy?: number }) {
  // Two circular lenses top-left + Glyph Matrix dot pattern
  return (
    <g>
      <circle cx={cx - 25} cy={cy - 68} r={7} fill="rgba(0,0,0,0.55)" />
      <circle cx={cx - 25} cy={cy - 68} r={5.5} fill="rgba(0,0,0,0.85)" />
      <circle cx={cx - 8} cy={cy - 68} r={7} fill="rgba(0,0,0,0.55)" />
      <circle cx={cx - 8} cy={cy - 68} r={5.5} fill="rgba(0,0,0,0.85)" />
      {/* Glyph matrix — dot grid */}
      <g fill="rgba(255,255,255,0.35)">
        {Array.from({ length: 12 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={cx + 8 + c * 3.5} cy={cy - 60 + r * 3.5} r={0.6} />
          ))
        )}
      </g>
    </g>
  );
}

function OnePlusCameras({ cx = 100, cy = 100 }: { cx?: number; cy?: number }) {
  // Large circular housing, centered top
  return (
    <g>
      <circle cx={cx} cy={cy - 65} r={22} fill="rgba(0,0,0,0.35)" />
      <circle cx={cx} cy={cy - 65} r={20} fill="rgba(0,0,0,0.55)" />
      <circle cx={cx - 9} cy={cy - 70} r={5.5} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx - 9} cy={cy - 70} r={3} fill="rgba(255,255,255,0.12)" />
      <circle cx={cx + 9} cy={cy - 70} r={5.5} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx + 9} cy={cy - 70} r={3} fill="rgba(255,255,255,0.12)" />
      <circle cx={cx} cy={cy - 55} r={5.5} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx} cy={cy - 55} r={3} fill="rgba(255,255,255,0.12)" />
      {/* Hasselblad flourish */}
      <text x={cx} y={cy - 40} fontSize="5" fill="rgba(255,255,255,0.5)" textAnchor="middle" fontFamily="Georgia">HASSELBLAD</text>
    </g>
  );
}

function XiaomiCameras({ cx = 100, cy = 100 }: { cx?: number; cy?: number }) {
  // Square housing top-left with 4 circular lenses in a 2x2 grid
  const bx = cx - 40;
  const by = cy - 78;
  return (
    <g>
      <rect x={bx} y={by} width={36} height={36} rx={8} fill="rgba(0,0,0,0.42)" />
      <circle cx={bx + 10} cy={by + 10} r={5} fill="rgba(0,0,0,0.9)" />
      <circle cx={bx + 26} cy={by + 10} r={5} fill="rgba(0,0,0,0.9)" />
      <circle cx={bx + 10} cy={by + 26} r={5} fill="rgba(0,0,0,0.9)" />
      <circle cx={bx + 26} cy={by + 26} r={5} fill="rgba(0,0,0,0.9)" />
      {/* Leica badge */}
      <text x={cx + 8} y={by + 18} fontSize="4.5" fill="rgba(255,0,0,0.6)" fontFamily="Georgia">LEICA</text>
    </g>
  );
}

function HonorCameras({ cx = 100, cy = 100 }: { cx?: number; cy?: number }) {
  // Oval housing with 3 aligned lenses
  return (
    <g>
      <ellipse cx={cx} cy={cy - 62} rx={26} ry={18} fill="rgba(0,0,0,0.4)" />
      <circle cx={cx - 12} cy={cy - 62} r={6} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx} cy={cy - 62} r={7} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx + 12} cy={cy - 62} r={5} fill="rgba(0,0,0,0.9)" />
    </g>
  );
}

function GenericCameras({ cx = 100, cy = 100 }: { cx?: number; cy?: number }) {
  return (
    <g>
      <rect x={cx - 32} y={cy - 78} width={20} height={20} rx={4} fill="rgba(0,0,0,0.45)" />
      <circle cx={cx - 26} cy={cy - 72} r={4} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx - 18} cy={cy - 72} r={4} fill="rgba(0,0,0,0.9)" />
      <circle cx={cx - 22} cy={cy - 64} r={4} fill="rgba(0,0,0,0.9)" />
    </g>
  );
}

function LensCluster({ centers, r }: { centers: [number, number][]; r: number }) {
  return (
    <g>
      {centers.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r + 0.8} fill="rgba(255,255,255,0.06)" />
          <circle cx={cx} cy={cy} r={r} fill="rgba(0,0,0,0.92)" />
          <circle cx={cx} cy={cy} r={r * 0.42} fill="rgba(20,40,80,0.6)" />
          <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.15} fill="rgba(255,255,255,0.35)" />
        </g>
      ))}
    </g>
  );
}

/* The main renderer */
/** Studio grey that official packshots are shot on (Apple's #F5F5F7). */
export const PACKSHOT_BG = '#F5F5F7';

export function PhoneArt({ bg, fg, accent, brand = 'generic', variant = 'monolith', className, animated = false, image, alt, packshotPadding = '6%' }: Props) {
  // Official product shot: show the product itself on a neutral studio
  // background, never cropped and never tinted.
  if (image && isPackshot(image)) {
    return (
      <div className={className} style={{ backgroundColor: PACKSHOT_BG, position: 'relative', overflow: 'hidden' }}>
        <img
          src={image}
          alt={alt ?? `${brand} product`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-contain"
          style={{ padding: packshotPadding }}
        />
      </div>
    );
  }

  // Lifestyle photo: render it over a tinted glow.
  if (image) {
    return (
      <div className={className} style={{ backgroundColor: bg, position: 'relative', overflow: 'hidden' }}>
        {/* Ambient glow behind the photo */}
        <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 30%, ${fg}44, transparent 55%), radial-gradient(circle at 80% 70%, ${accent ?? fg}55, transparent 45%)` }} />
        <img
          src={image}
          alt={alt ?? `${brand} phone`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: 'scale(1.02)' }}
        />
      </div>
    );
  }

  const uid = `art-${bg.replace('#', '')}-${fg.replace('#', '')}-${brand}`;
  const w = 90;
  const h = 165;
  const cx = 100;
  const cy = 100;

  const Cameras = () => {
    switch (brand) {
      case 'apple': return <AppleCameras cx={cx} cy={cy} w={w} />;
      case 'samsung': return <SamsungCameras cx={cx} cy={cy} />;
      case 'google': return <PixelCameras cx={cx} cy={cy} w={w} />;
      case 'nothing': return <NothingCameras cx={cx} cy={cy} />;
      case 'oneplus': return <OnePlusCameras cx={cx} cy={cy} />;
      case 'xiaomi': return <XiaomiCameras cx={cx} cy={cy} />;
      case 'honor': return <HonorCameras cx={cx} cy={cy} />;
      default: return <GenericCameras cx={cx} cy={cy} />;
    }
  };

  const phoneGroup = (
    <g>
      <PhoneBody fg={fg} w={w} h={h} r={w * 0.14} />
      <Cameras />
      {/* Optional bottom logo hint */}
      {brand === 'apple' && (
        <g transform={`translate(${cx}, ${cy + 55})`}>
          <path d="M0-6 c-2 0 -3 1 -4 3 c-1 -2 -2 -3 -4 -3 c-3 0 -5 3 -5 6 c0 4 4 8 6 8 c1 0 2 -1 3 -1 c1 0 2 1 3 1 c2 0 6 -4 6 -8 c0 -3 -2 -6 -5 -6z" fill="rgba(255,255,255,0.14)" transform="scale(0.6)" />
        </g>
      )}
      {brand === 'samsung' && (
        <text x={cx} y={cy + 68} fill="rgba(255,255,255,0.14)" fontSize="5" textAnchor="middle" fontFamily="Arial" fontWeight="700">SAMSUNG</text>
      )}
      {brand === 'google' && (
        <text x={cx} y={cy + 68} fill="rgba(255,255,255,0.14)" fontSize="5" textAnchor="middle" fontFamily="Arial" fontWeight="500">Google</text>
      )}
      {brand === 'nothing' && (
        <text x={cx} y={cy + 68} fill="rgba(255,255,255,0.35)" fontSize="4.2" textAnchor="middle" fontFamily="Arial" letterSpacing="2">NOTHING</text>
      )}
    </g>
  );

  return (
    <div className={className} style={{ backgroundColor: bg, position: 'relative', overflow: 'hidden' }}>
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full">
        <defs>
          <radialGradient id={`${uid}-glow-a`} cx="30%" cy="30%">
            <stop offset="0%" stopColor={fg} stopOpacity="0.65" />
            <stop offset="60%" stopColor={fg} stopOpacity="0.12" />
            <stop offset="100%" stopColor={bg} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-glow-b`} cx="82%" cy="70%">
            <stop offset="0%" stopColor={accent ?? fg} stopOpacity="0.55" />
            <stop offset="70%" stopColor={accent ?? fg} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-body-hi`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>

        {/* Background wash */}
        {variant !== 'grid' && (
          <>
            <rect x="0" y="0" width="200" height="200" fill={`url(#${uid}-glow-a)`} />
            <rect x="0" y="0" width="200" height="200" fill={`url(#${uid}-glow-b)`} />
          </>
        )}
        {variant === 'grid' && (
          <g fill={fg} opacity="0.18">
            {Array.from({ length: 30 }).map((_, r) =>
              Array.from({ length: 30 }).map((_, c) => (
                <circle key={`${r}-${c}`} cx={c * 7} cy={r * 7} r={0.6} />
              ))
            )}
          </g>
        )}
        {variant === 'orbit' && (
          <g stroke={fg} strokeWidth="0.4" fill="none" opacity="0.35">
            <circle cx="100" cy="100" r="34" />
            <circle cx="100" cy="100" r="58" />
            <circle cx="100" cy="100" r="84" />
          </g>
        )}
        {variant === 'wave' && (
          <g stroke={fg} strokeWidth="0.4" fill="none" opacity="0.25">
            {[0, 25, 50, 75, 100, 125, 150, 175].map((y, i) => (
              <path key={i} d={`M 0 ${y + 12} Q 50 ${y - 6}, 100 ${y + 12} T 200 ${y + 12}`} />
            ))}
          </g>
        )}
        {variant === 'prism' && (
          <g fill={fg} opacity="0.1">
            <polygon points="0,0 120,0 0,90" />
            <polygon points="200,200 200,140 140,200" />
          </g>
        )}

        {/* Foreground device */}
        {animated ? (
          <motion.g
            initial={{ y: 4 }}
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {phoneGroup}
          </motion.g>
        ) : (
          phoneGroup
        )}

        {/* Body highlight overlay */}
        <path d={bodyPath(cx, cy, w, h, w * 0.14)} fill={`url(#${uid}-body-hi)`} pointerEvents="none" />
      </svg>
    </div>
  );
}

/* Compact swatch for color picking */
export function ColorSwatch({ hex, hex2, size = 28, ring, ringed }: { hex: string; hex2?: string; size?: number; ring?: string; ringed?: boolean }) {
  const bg = hex2 ? `linear-gradient(135deg, ${hex} 0%, ${hex2} 100%)` : hex;
  return (
    <span
      style={{
        width: size,
        height: size,
        background: bg,
        boxShadow: ringed ? `inset 0 0 0 2px #ffffff, 0 0 0 2px ${ring ?? '#0062FF'}` : 'inset 0 0 0 1px rgba(0,0,0,0.12)',
      }}
      className="rounded-full inline-block transition"
    />
  );
}

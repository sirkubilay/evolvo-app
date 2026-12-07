import { useId } from 'react';
import { PREMIUM_AVATAR_BY_ID, isPremiumAvatarId } from '../data/constants';
import './premiumAvatars.css';

// Hareketli (ücretli) avatarlar: Evolvo'ya özel çizilmiş SVG karakterler, CSS ile canlanır.
// Her biri 64×64 viewBox'ta çizilir; arka planda kendi renginde parlayan bir halka vardır.

const star = (x, y, r) => `M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`;

const ARTS = {
  // ---------- Neon Tilki: kuyruğunu sallar, göz kırpar ----------
  p_tilki: {
    bg: ['#7c2d12', '#1c0a03'], ring: '#fb923c',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}o`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdba74" /><stop offset="1" stopColor="#ea580c" /></linearGradient>
        </defs>
        <g className="pa-swish pa-vb" style={{ transformOrigin: '40px 52px' }}>
          <path d="M36 51 C49 57 61 48 56.5 34 C55 30 50.5 30.5 51 35 C52 42 46 46 36 44 Z" fill={`url(#${u}o)`} />
          <path d="M56.5 34 C55 30 50.5 30.5 51 35 C52.5 37.5 55.5 37.5 56.5 34 Z" fill="#fff7ed" />
        </g>
        <ellipse cx="30" cy="56" rx="13" ry="7" fill="#ea580c" />
        <ellipse cx="30" cy="57.5" rx="6" ry="4" fill="#fff7ed" />
        <g className="pa-bob">
          <path d="M15 30 L18 8 L30 20 Z" fill="#f97316" />
          <path d="M18.5 25 L19.5 13.5 L26 20.5 Z" fill="#7c2d12" />
          <path d="M49 30 L46 8 L34 20 Z" fill="#f97316" />
          <path d="M45.5 25 L44.5 13.5 L38 20.5 Z" fill="#7c2d12" />
          <path d="M13 30 Q13 17 32 17 Q51 17 51 30 Q51 40 32 51 Q13 40 13 30 Z" fill={`url(#${u}o)`} />
          <path d="M13 30 Q22 33 27 40 Q30 45 32 51 Q34 45 37 40 Q42 33 51 30 Q51 40 32 51 Q13 40 13 30 Z" fill="#fff7ed" />
          <g className="pa-blink"><ellipse cx="24" cy="30" rx="2.4" ry="3.2" fill="#1c1917" /><circle cx="24.8" cy="28.8" r=".8" fill="#fff" /></g>
          <g className="pa-blink"><ellipse cx="40" cy="30" rx="2.4" ry="3.2" fill="#1c1917" /><circle cx="40.8" cy="28.8" r=".8" fill="#fff" /></g>
          <ellipse cx="32" cy="46.5" rx="2.6" ry="1.9" fill="#1c1917" />
        </g>
      </>
    ),
  },

  // ---------- Harf Robotu: gözleri tarar, anteni yanıp söner ----------
  p_robot: {
    bg: ['#164e63', '#020617'], ring: '#22d3ee',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2e8f0" /><stop offset="1" stopColor="#64748b" /></linearGradient>
        </defs>
        <rect x="20" y="48" width="24" height="14" rx="5" fill={`url(#${u}s)`} />
        <circle className="pa-pulse" cx="32" cy="54.5" r="2.4" fill="#facc15" />
        <g className="pa-bob">
          <line x1="32" y1="18" x2="32" y2="9.5" stroke="#94a3b8" strokeWidth="2" />
          <circle className="pa-pulse" cx="32" cy="8" r="5" fill="#f43f5e" opacity=".35" />
          <circle cx="32" cy="8" r="2.8" fill="#f43f5e" />
          <rect x="9" y="27" width="5" height="12" rx="2" fill="#475569" />
          <rect x="50" y="27" width="5" height="12" rx="2" fill="#475569" />
          <rect x="13" y="17" width="38" height="31" rx="9" fill={`url(#${u}s)`} />
          <rect x="18" y="22.5" width="28" height="20" rx="5" fill="#0b1220" stroke="#22d3ee" strokeOpacity=".5" />
          <g className="pa-scan">
            <rect className="pa-blink" x="23" y="27.5" width="5" height="7" rx="2" fill="#22d3ee" />
            <rect className="pa-blink" x="36" y="27.5" width="5" height="7" rx="2" fill="#22d3ee" />
          </g>
          <path d="M26 38.5 Q32 41.5 38 38.5" stroke="#22d3ee" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
      </>
    ),
  },

  // ---------- Mini Ejder: kanat çırpar ----------
  p_ejder: {
    bg: ['#14532d', '#03140a'], ring: '#4ade80',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ade80" /><stop offset="1" stopColor="#15803d" /></linearGradient>
        </defs>
        <g className="pa-flapL pa-vb" style={{ transformOrigin: '20px 36px' }}>
          <path d="M21 37 C10 30 5 21 7 13 C11 19 15 20 18 21 C16 25 17 30 23 33 Z" fill="#166534" />
        </g>
        <g className="pa-flapR pa-vb" style={{ transformOrigin: '44px 36px' }}>
          <path d="M43 37 C54 30 59 21 57 13 C53 19 49 20 46 21 C48 25 47 30 41 33 Z" fill="#166534" />
        </g>
        <ellipse cx="32" cy="55" rx="13" ry="8" fill={`url(#${u}g)`} />
        <ellipse cx="32" cy="56.5" rx="7" ry="5" fill="#bbf7d0" />
        <g className="pa-bob">
          <path d="M22 22 L18.5 11 L27.5 18.5 Z" fill="#fde68a" />
          <path d="M42 22 L45.5 11 L36.5 18.5 Z" fill="#fde68a" />
          <path d="M28 20 L30 14 L32 19 L34 14 L36 20 Z" fill="#16a34a" />
          <ellipse cx="32" cy="32" rx="16.5" ry="14.5" fill={`url(#${u}g)`} />
          <ellipse cx="20.5" cy="38" rx="2.6" ry="1.5" fill="#f472b6" opacity=".55" />
          <ellipse cx="43.5" cy="38" rx="2.6" ry="1.5" fill="#f472b6" opacity=".55" />
          <g className="pa-blink"><ellipse cx="25" cy="29" rx="4.2" ry="4.6" fill="#fff" /><ellipse cx="26" cy="30" rx="2.1" ry="2.9" fill="#111827" /><circle cx="26.7" cy="28.8" r=".8" fill="#fff" /></g>
          <g className="pa-blink"><ellipse cx="39" cy="29" rx="4.2" ry="4.6" fill="#fff" /><ellipse cx="38" cy="30" rx="2.1" ry="2.9" fill="#111827" /><circle cx="38.7" cy="28.8" r=".8" fill="#fff" /></g>
          <ellipse cx="32" cy="40" rx="9" ry="6" fill="#86efac" />
          <circle cx="29" cy="38.5" r="1.1" fill="#166534" />
          <circle cx="35" cy="38.5" r="1.1" fill="#166534" />
          <path d="M28.5 42.5 Q32 45 35.5 42.5" stroke="#166534" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
        <circle className="pa-rise" cx="23" cy="20" r="2" fill="#d1fae5" />
        <circle className="pa-rise2" cx="41" cy="20" r="1.6" fill="#d1fae5" />
      </>
    ),
  },

  // ---------- Astronot: süzülür, vizörde ışık gezer ----------
  p_astronot: {
    bg: ['#312e81', '#05031a'], ring: '#a78bfa',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}v`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1e1b4b" /><stop offset=".6" stopColor="#4c1d95" /><stop offset="1" stopColor="#db2777" /></linearGradient>
          <clipPath id={`${u}c`}><ellipse cx="32" cy="30" rx="12" ry="10" /></clipPath>
        </defs>
        <path className="pa-twinkle" d={star(12, 15, 2.6)} fill="#fde68a" />
        <path className="pa-twinkle2" d={star(53, 13, 2)} fill="#e0e7ff" />
        <path className="pa-twinkle3" d={star(52, 47, 2.4)} fill="#fde68a" />
        <g className="pa-float">
          <rect x="19" y="44" width="26" height="17" rx="7" fill="#e2e8f0" />
          <rect x="26.5" y="49" width="11" height="7" rx="1.5" fill="#475569" />
          <circle className="pa-pulse" cx="29.5" cy="52.5" r="1.2" fill="#22c55e" />
          <circle cx="34.5" cy="52.5" r="1.2" fill="#f43f5e" />
          <line x1="45" y1="17" x2="48.5" y2="11.5" stroke="#94a3b8" strokeWidth="1.5" />
          <circle className="pa-pulse" cx="49" cy="11" r="1.9" fill="#facc15" />
          <circle cx="32" cy="29" r="17" fill="#f8fafc" stroke="#cbd5e1" />
          <ellipse cx="32" cy="30" rx="12" ry="10" fill={`url(#${u}v)`} />
          <g clipPath={`url(#${u}c)`}><rect className="pa-shine" x="29" y="16" width="5" height="28" fill="#fff" opacity=".35" /></g>
          <ellipse cx="26" cy="25.5" rx="3.2" ry="1.6" fill="#fff" opacity=".55" />
          <path className="pa-twinkle2" d={star(37, 33, 1.4)} fill="#fff" />
        </g>
      </>
    ),
  },

  // ---------- Neon Hayalet: süzülür, etrafına bakınır ----------
  p_hayalet: {
    bg: ['#4c1d95', '#0b0418'], ring: '#c084fc',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}h`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#faf5ff" /><stop offset="1" stopColor="#c4b5fd" /></linearGradient>
        </defs>
        <path className="pa-twinkle" d={star(11, 22, 2.2)} fill="#e9d5ff" />
        <path className="pa-twinkle3" d={star(54, 18, 2.6)} fill="#e9d5ff" />
        <path className="pa-twinkle2" d={star(52, 50, 1.8)} fill="#f5d0fe" />
        <g className="pa-float">
          <path d="M16.5 53 V30 A15.5 15.5 0 0 1 47.5 30 V53 Q43.6 48 39.75 53 Q35.9 58 32 53 Q28.1 48 24.25 53 Q20.4 58 16.5 53 Z" fill={`url(#${u}h)`} stroke="#a78bfa" strokeWidth="1" />
          <g className="pa-look">
            <g className="pa-blink"><ellipse cx="26" cy="31" rx="3" ry="4.2" fill="#1e1b4b" /><circle cx="27" cy="29.5" r="1" fill="#fff" /></g>
            <g className="pa-blink"><ellipse cx="38" cy="31" rx="3" ry="4.2" fill="#1e1b4b" /><circle cx="39" cy="29.5" r="1" fill="#fff" /></g>
          </g>
          <ellipse cx="22" cy="38" rx="2.6" ry="1.5" fill="#f9a8d4" opacity=".7" />
          <ellipse cx="42" cy="38" rx="2.6" ry="1.5" fill="#f9a8d4" opacity=".7" />
          <ellipse cx="32" cy="40.5" rx="2.4" ry="3" fill="#1e1b4b" />
        </g>
      </>
    ),
  },

  // ---------- Bilge Baykuş: mezuniyet kepi, püskülü sallanır ----------
  p_baykus: {
    bg: ['#713f12', '#140b02'], ring: '#fbbf24',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b45309" /><stop offset="1" stopColor="#713f12" /></linearGradient>
        </defs>
        <g className="pa-tilt">
          <ellipse cx="15.5" cy="44" rx="4.5" ry="10" fill="#78350f" />
          <ellipse cx="48.5" cy="44" rx="4.5" ry="10" fill="#78350f" />
          <ellipse cx="32" cy="40" rx="17" ry="19.5" fill={`url(#${u}b)`} />
          <ellipse cx="32" cy="48" rx="10" ry="10.5" fill="#fde68a" />
          <path d="M27 45 l2 2 l2 -2 M33 45 l2 2 l2 -2 M30 50 l2 2 l2 -2" stroke="#d97706" strokeWidth="1" fill="none" strokeLinecap="round" />
          <circle cx="25" cy="33" r="7.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="39" cy="33" r="7.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
          <g className="pa-blink2"><circle cx="25" cy="33" r="3.7" fill="#1c1917" /><circle cx="26.3" cy="31.7" r="1.2" fill="#fff" /></g>
          <g className="pa-blink2"><circle cx="39" cy="33" r="3.7" fill="#1c1917" /><circle cx="40.3" cy="31.7" r="1.2" fill="#fff" /></g>
          <path d="M29.5 38.5 L34.5 38.5 L32 43.5 Z" fill="#f97316" />
          <path d="M23.5 18.5 V23 Q32 27.5 40.5 23 V18.5 L32 22 Z" fill="#0f172a" />
          <path d="M16 15.5 L32 9 L48 15.5 L32 22 Z" fill="#1e293b" stroke="#334155" strokeWidth=".6" />
          <circle cx="32" cy="15.5" r="1.2" fill="#facc15" />
          <g className="pa-swing pa-vb" style={{ transformOrigin: '32px 15.5px' }}>
            <path d="M32 15.5 L45 17 L45 25" stroke="#facc15" strokeWidth="1.2" fill="none" />
            <rect x="43.6" y="24" width="2.8" height="4.5" rx="1" fill="#facc15" />
          </g>
        </g>
      </>
    ),
  },

  // ---------- Anka Kuşu: alev kanatlar, tepesi titrer ----------
  p_anka: {
    bg: ['#7f1d1d', '#1a0303'], ring: '#f97316',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}f`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#dc2626" /><stop offset=".6" stopColor="#f97316" /><stop offset="1" stopColor="#fde047" /></linearGradient>
          <linearGradient id={`${u}r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f87171" /><stop offset="1" stopColor="#b91c1c" /></linearGradient>
        </defs>
        <g className="pa-flicker"><path d="M27 52 Q24 60 17 62 Q26 61 30 54 Z" fill="#f97316" /></g>
        <g className="pa-flicker2"><path d="M32 54 Q32 61 29 64 Q35 61 34 54 Z" fill="#facc15" /></g>
        <g className="pa-flicker"><path d="M37 52 Q40 60 47 62 Q38 61 34 54 Z" fill="#f97316" /></g>
        <g className="pa-flapL pa-vb" style={{ transformOrigin: '27px 40px' }}>
          <path d="M27 41 C16 37 8 29 5 18 C11 24 15 26 20 26 C16 22 15 18 16 13 C20 21 26 28 31 32 Z" fill={`url(#${u}f)`} />
        </g>
        <g className="pa-flapR pa-vb" style={{ transformOrigin: '37px 40px' }}>
          <path d="M37 41 C48 37 56 29 59 18 C53 24 49 26 44 26 C48 22 49 18 48 13 C44 21 38 28 33 32 Z" fill={`url(#${u}f)`} />
        </g>
        <g className="pa-bob">
          <ellipse cx="32" cy="43" rx="9.5" ry="12" fill={`url(#${u}r)`} />
          <ellipse cx="32" cy="46" rx="5" ry="7" fill="#fed7aa" />
          <g className="pa-flicker2"><path d="M29 19 C26 15 26 11 27.5 8 C28.5 12 30 13 31.5 17 Z" fill="#fb923c" /></g>
          <g className="pa-flicker"><path d="M32 18 C30 13 31 8 34.5 4.5 C33.5 9 36.5 11 35 17 Z" fill="#facc15" /></g>
          <g className="pa-flicker2"><path d="M35 19 C38 15 38 12 37 9 C37 12.5 35.5 14 33 17.5 Z" fill="#fb923c" /></g>
          <circle cx="32" cy="26" r="9.5" fill={`url(#${u}r)`} />
          <g className="pa-blink"><ellipse cx="28.5" cy="25" rx="1.7" ry="2.2" fill="#1c1917" /><circle cx="29.1" cy="24.2" r=".6" fill="#fff" /></g>
          <g className="pa-blink"><ellipse cx="35.5" cy="25" rx="1.7" ry="2.2" fill="#1c1917" /><circle cx="36.1" cy="24.2" r=".6" fill="#fff" /></g>
          <path d="M29.8 28.5 L34.2 28.5 L32 32.5 Z" fill="#facc15" />
        </g>
      </>
    ),
  },

  // ---------- Kozmik Kedi: kuyruk sallar, benekleri parıldar ----------
  p_kedi: {
    bg: ['#1e3a8a', '#020617'], ring: '#818cf8',
    draw: (u) => (
      <>
        <defs>
          <linearGradient id={`${u}k`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6366f1" /><stop offset="1" stopColor="#6d28d9" /></linearGradient>
        </defs>
        <path className="pa-twinkle2" d={star(10, 16, 2.2)} fill="#fde68a" />
        <path className="pa-twinkle" d={star(55, 50, 2)} fill="#c7d2fe" />
        <g className="pa-swish pa-vb" style={{ transformOrigin: '42px 54px' }}>
          <path d="M41 55 C55 55 58 44 53 37 C52 44 48 48 41 48 Z" fill={`url(#${u}k)`} />
        </g>
        <ellipse cx="31" cy="56" rx="12.5" ry="7" fill={`url(#${u}k)`} />
        <g className="pa-bob">
          <path d="M15.5 29 L16.5 10 L28 19.5 Z" fill="#6366f1" />
          <path d="M18.8 23.5 L19.3 14.5 L25 19.5 Z" fill="#f9a8d4" />
          <path d="M48.5 29 L47.5 10 L36 19.5 Z" fill="#6d28d9" />
          <path d="M45.2 23.5 L44.7 14.5 L39 19.5 Z" fill="#f9a8d4" />
          <ellipse cx="32" cy="32" rx="17.5" ry="15" fill={`url(#${u}k)`} />
          <circle className="pa-twinkle" cx="23" cy="22.5" r="1" fill="#fff" />
          <circle className="pa-twinkle3" cx="41" cy="21.5" r="1.2" fill="#fff" />
          <circle className="pa-twinkle2" cx="36" cy="25" r=".7" fill="#fff" />
          <g className="pa-blink2"><ellipse cx="25" cy="31.5" rx="3.3" ry="3.9" fill="#4ade80" /><ellipse cx="25" cy="31.5" rx="1" ry="3.1" fill="#052e16" /></g>
          <g className="pa-blink2"><ellipse cx="39" cy="31.5" rx="3.3" ry="3.9" fill="#4ade80" /><ellipse cx="39" cy="31.5" rx="1" ry="3.1" fill="#052e16" /></g>
          <path d="M30.4 37.5 L33.6 37.5 L32 39.4 Z" fill="#f9a8d4" />
          <path d="M32 39.4 Q30.5 42 28.5 41 M32 39.4 Q33.5 42 35.5 41" stroke="#c7d2fe" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M22 38 L11.5 36 M22 40.5 L12 41.5 M42 38 L52.5 36 M42 40.5 L52 41.5" stroke="#c7d2fe" strokeWidth=".8" opacity=".8" strokeLinecap="round" />
        </g>
      </>
    ),
  },
};

/** Ücretli avatarın SVG çizimi (kutusunun tamamını doldurur). */
export const PremiumAvatarArt = ({ id, className = '', backdrop = true, style }) => {
  const u = `pa${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const art = ARTS[id];
  if (!art) return null;
  return (
    <span className={`pa inline-block ${className}`} style={style} aria-label={PREMIUM_AVATAR_BY_ID[id]?.label}>
      <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
        {backdrop && (
          <>
            <defs>
              <radialGradient id={`${u}bg`} cx=".5" cy=".42" r=".6"><stop offset="0" stopColor={art.bg[0]} /><stop offset="1" stopColor={art.bg[1]} /></radialGradient>
            </defs>
            <clipPath id={`${u}clip`}><circle cx="32" cy="32" r="31" /></clipPath>
            <circle cx="32" cy="32" r="31" fill={`url(#${u}bg)`} />
          </>
        )}
        <g clipPath={backdrop ? `url(#${u}clip)` : undefined}>{art.draw(u)}</g>
        {backdrop && <circle className="pa-ring" cx="32" cy="32" r="30.5" fill="none" stroke={art.ring} strokeWidth="1.4" />}
      </svg>
    </span>
  );
};

/**
 * Herhangi bir avatarı gösterir: ücretli kimlik (p_...) verilmişse hareketli çizim, yoksa emoji.
 * size: CSS boyutu; varsayılan '1.25em' sayesinde mevcut text-xl / text-5xl kutularına oturur.
 */
export const AvatarIcon = ({ avatar, avatarId, size = '1.25em', className = '' }) => {
  const id = avatarId || (typeof avatar === 'object' ? avatar?.id : null);
  if (isPremiumAvatarId(id)) {
    return <PremiumAvatarArt id={id} className={`align-middle ${className}`} style={{ width: size, height: size }} />;
  }
  const emoji = typeof avatar === 'object' ? avatar?.icon : avatar;
  return <span className={className}>{emoji || '👤'}</span>;
};

/* ==========================================================================
   Zincate Subject Progress Diorama (Seamless Living Diorama & 10-Milestone Track)
   - Unified React component for all themes:
     * Atmosphere Light  -> Terrarium (Bình kính Nhà kính)
     * Atmosphere Dark   -> Constellation Orrery (Bản đồ Chòm sao)
     * Xmas Light / Dark -> Christmas Tree (Cây thông Giáng sinh)
     * Kyoto Light/Dark  -> Sakura Branch & Lantern (Cành đào Khai bút)
     * Clean Light/Dark  -> Minimalist Progress Ring (Tiến độ học phần)
   - Zero square box around artwork; seamless ambient radial glow blend.
   - Minimal 2-tier copy on the right (no duplicated Accuracy/Wrong stats).
   - 10-milestone interactive track (10% -> 100%) with hover/focus tooltips.
   ========================================================================== */
import React, { useEffect, useId, useMemo, useState } from 'react';
import { useApp } from '../app/AppContext';

export type DioramaVariant =
  | 'terrarium'
  | 'constellation'
  | 'xmas-light'
  | 'xmas-dark'
  | 'kyoto-light'
  | 'kyoto-dark'
  | 'clean-light'
  | 'clean-dark';

export interface SubjectProgressDioramaProps {
  done: number;
  total: number;
  unit?: string;
  forceVariant?: DioramaVariant;
}

interface VariantMeta {
  eyebrow: string;
  pillUnit: string;
  ariaLabel: string;
}

const VARIANT_META: Record<DioramaVariant, VariantMeta> = {
  terrarium: {
    eyebrow: 'BÌNH KÍNH NHÀ KÍNH',
    pillUnit: 'tầng lá',
    ariaLabel: 'Tiến độ nuôi dưỡng bình kính nhà kính'
  },
  constellation: {
    eyebrow: 'BẢN ĐỒ CHÒM SAO',
    pillUnit: 'vì sao',
    ariaLabel: 'Tiến độ thắp sáng bản đồ chòm sao'
  },
  'xmas-light': {
    eyebrow: 'CÂY THÔNG GIÁNG SINH',
    pillUnit: 'bóng đèn',
    ariaLabel: 'Tiến độ thắp sáng cây thông Giáng sinh'
  },
  'xmas-dark': {
    eyebrow: 'CÂY THÔNG GIÁNG SINH',
    pillUnit: 'bóng đèn',
    ariaLabel: 'Tiến độ thắp sáng cây thông Giáng sinh'
  },
  'kyoto-light': {
    eyebrow: 'CÀNH ĐÀO KHAI BÚT',
    pillUnit: 'hoa đào',
    ariaLabel: 'Tiến độ nở hoa cành đào khai bút'
  },
  'kyoto-dark': {
    eyebrow: 'HỒ HOA ĐĂNG ĐÊM XUÂN',
    pillUnit: 'hoa đăng',
    ariaLabel: 'Tiến độ thắp sáng hồ hoa đăng đêm xuân'
  },
  'clean-light': {
    eyebrow: 'TIẾN ĐỘ HỌC PHẦN',
    pillUnit: 'cột mốc',
    ariaLabel: 'Tiến độ hoàn thành học phần'
  },
  'clean-dark': {
    eyebrow: 'TIẾN ĐỘ HỌC PHẦN',
    pillUnit: 'cột mốc',
    ariaLabel: 'Tiến độ hoàn thành học phần'
  }
};

/* Cross-device vector micro-icon for the stage pill (no OS-dependent emoji) */
const StagePillSvgIcon: React.FC<{ variant: DioramaVariant }> = ({ variant }) => {
  if (variant === 'terrarium') {
    return (
      <svg className="diorama-pill-svg" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M13 3 C7.8 3.2, 4.2 6.8, 3.8 12.2 C9.2 11.8, 12.8 8.2, 13 3 Z" fill="currentColor" />
        <path d="M3.5 12.5 L9.5 6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />
      </svg>
    );
  }
  if (variant === 'constellation') {
    return (
      <svg className="diorama-pill-svg" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 1.8 Q9.1 6.9 14.2 8 Q9.1 9.1 8 14.2 Q6.9 9.1 1.8 8 Q6.9 6.9 8 1.8 Z" fill="currentColor" />
      </svg>
    );
  }
  if (variant === 'xmas-light' || variant === 'xmas-dark') {
    return (
      <svg className="diorama-pill-svg" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 1.8 L9.8 6 L14.2 6.4 L10.8 9.3 L11.8 13.8 L8 11.4 L4.2 13.8 L5.2 9.3 L1.8 6.4 L6.2 6 Z" fill="currentColor" />
      </svg>
    );
  }
  if (variant === 'kyoto-light') {
    return (
      <svg className="diorama-pill-svg" viewBox="0 0 16 16" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="8" cy="4.8" rx="1.9" ry="2.8" transform={`rotate(${deg} 8 8)`} fill="currentColor" />
        ))}
        <circle cx="8" cy="8" r="1.4" fill="currentColor" opacity="0.35" />
      </svg>
    );
  }
  if (variant === 'kyoto-dark') {
    return (
      <svg className="diorama-pill-svg" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M2.2 11.4 Q5.2 6.8 8 10.2 Q10.8 6.8 13.8 11.4 Q8 13.8 2.2 11.4 Z" fill="currentColor" opacity="0.88" />
        <path d="M4.6 10.8 Q6.4 5.2 8 9.2 Q9.6 5.2 11.4 10.8 Q8 12.6 4.6 10.8 Z" fill="currentColor" />
        <path d="M8 2.4 C9.3 4.2 9.4 5.8 8 7.2 C6.6 5.8 6.7 4.2 8 2.4 Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="diorama-pill-svg" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="2.2" fill="currentColor" />
    </svg>
  );
};

function resolveVariant(
  theme: 'light' | 'dark',
  themePack: string,
  themeMode: string,
  domPack: string | null
): DioramaVariant {
  const isDark = theme === 'dark';
  const rawPack = (themeMode === 'off' ? 'clean' : (domPack || themePack || 'clean')).toLowerCase();

  if (rawPack === 'atmosphere') {
    return isDark ? 'constellation' : 'terrarium';
  }
  if (rawPack === 'xmas') {
    return isDark ? 'xmas-dark' : 'xmas-light';
  }
  if (rawPack === 'kyoto' || rawPack === 'kyoto-spring') {
    return isDark ? 'kyoto-dark' : 'kyoto-light';
  }
  return isDark ? 'clean-dark' : 'clean-light';
}

/* --------------------------------------------------------------------------
   1. TERRARIUM SVG (Atmosphere Light — 10 botanical leaf stages + 100% bloom)
   -------------------------------------------------------------------------- */
const TerrariumSvg: React.FC<{ lit: number; complete: boolean; uid: string }> = ({ lit, complete, uid }) => {
  const stemTopY = Math.max(41, 98 - lit * 5.6);
  const fronds = [
    { d: 'M64 95 C52 93, 44 87, 39 81 C49 81, 57 86, 64 95 Z', c: '#216e59', vein: 'M64 95 Q52 88 43 83' },
    { d: 'M64 93 C76 91, 84 85, 89 79 C79 79, 71 84, 64 93 Z', c: '#2a7d65', vein: 'M64 93 Q76 86 85 81' },
    { d: 'M64 84 C49 79, 40 71, 37 62 C48 64, 57 72, 64 84 Z', c: '#2f8a6f', vein: 'M64 84 Q51 74 41 66' },
    { d: 'M64 82 C79 77, 88 69, 91 60 C80 62, 71 70, 64 82 Z', c: '#257960', vein: 'M64 82 Q77 72 87 64' },
    { d: 'M64 73 C51 67, 44 59, 43 50 C52 53, 59 61, 64 73 Z', c: '#38997c', vein: 'M64 73 Q53 63 46 54' },
    { d: 'M64 71 C77 65, 84 57, 85 48 C76 51, 69 59, 64 71 Z', c: '#2c856b', vein: 'M64 71 Q75 61 82 52' },
    { d: 'M64 61 C54 55, 49 47, 50 39 C57 42, 62 50, 64 61 Z', c: '#46ab8c', vein: 'M64 61 Q56 52 52 43' },
    { d: 'M64 59 C74 53, 79 45, 78 37 C71 40, 66 48, 64 59 Z', c: '#3a9b7d', vein: 'M64 59 Q72 50 76 41' }
  ];

  const dewdrops = [
    { cx: 45, cy: 84, at: 1 },
    { cx: 83, cy: 82, at: 2 },
    { cx: 43, cy: 67, at: 3 },
    { cx: 85, cy: 65, at: 4 },
    { cx: 48, cy: 54, at: 5 },
    { cx: 80, cy: 52, at: 6 }
  ];

  return (
    <svg className="diorama-svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#d7f0eb" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#89bdb3" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6c4930" />
          <stop offset="35%" stopColor="#946845" />
          <stop offset="70%" stopColor="#7c5436" />
          <stop offset="100%" stopColor="#563823" />
        </linearGradient>
        <linearGradient id={`${uid}-soil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5f4938" />
          <stop offset="100%" stopColor="#35261b" />
        </linearGradient>
        <linearGradient id={`${uid}-moss`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#26684f" />
          <stop offset="50%" stopColor="#3d916f" />
          <stop offset="100%" stopColor="#25624b" />
        </linearGradient>
        <radialGradient id={`${uid}-bloom`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3c4" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#ffd77a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd77a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft contact shadow */}
      <ellipse cx="64" cy="118" rx="40" ry="5.5" fill="rgba(22, 54, 48, 0.16)" />

      {/* Warm cedar/walnut wood base */}
      <rect x="26" y="106" width="76" height="10" rx="5" fill={`url(#${uid}-wood)`} stroke="#4f3421" strokeWidth="1" />
      <path d="M32 109.5 H96" stroke="#b5875f" strokeWidth="1" strokeLinecap="round" opacity="0.5" />

      {/* Glass cloche dome */}
      <path
        d="M30 106 V60 C30 32, 45 16, 64 16 C83 16, 98 32, 98 60 V106 Z"
        fill={`url(#${uid}-glass)`}
        stroke="#4f857e"
        strokeWidth="1.4"
      />
      {/* Top glass finial knob */}
      <circle cx="64" cy="11.5" r="4.2" fill="#edf8f6" stroke="#4f857e" strokeWidth="1.2" />
      <circle cx="62.7" cy="10.3" r="1.2" fill="#ffffff" opacity="0.9" />

      {/* Drainage charcoal + soil + plush moss */}
      <path d="M31.5 105.2 V99 Q64 95 96.5 99 V105.2 Z" fill="#2b312f" />
      <path d="M31.5 99.8 V93.5 Q64 87 96.5 93.5 V99.8 Z" fill={`url(#${uid}-soil)`} />
      <path d="M31.5 95 Q48 88 64 91 Q80 88 96.5 95 Q64 99.5 31.5 95 Z" fill={`url(#${uid}-moss)`} />
      <ellipse cx="45" cy="99.5" rx="3.8" ry="2" fill="#9fb0ac" opacity="0.82" />
      <ellipse cx="57" cy="102" rx="2.8" ry="1.5" fill="#829490" opacity="0.78" />
      <ellipse cx="81" cy="100" rx="4.2" ry="1.9" fill="#91a39f" opacity="0.82" />

      {/* Main stem */}
      <path
        d={`M64 95 Q62.5 ${Math.round((95 + stemTopY) / 2)} 64 ${stemTopY}`}
        fill="none"
        stroke={lit > 0 ? '#1c634f' : '#6f8e86'}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Progressive 8 fern fronds */}
      {fronds.map((f, idx) => {
        const unlocked = idx < lit;
        return (
          <g key={idx}>
            <path
              d={f.d}
              fill={unlocked ? f.c : '#9eb8b1'}
              opacity={unlocked ? 0.96 : 0.22}
            />
            {unlocked ? (
              <path d={f.vein} fill="none" stroke="#a6e6cf" strokeWidth="0.7" strokeLinecap="round" opacity="0.58" />
            ) : null}
          </g>
        );
      })}

      {/* Dewdrops on unlocked leaves */}
      {dewdrops.map((d, idx) =>
        lit >= d.at ? (
          <circle key={idx} cx={d.cx} cy={d.cy} r="1.35" fill="#e6fff7" opacity="0.92" />
        ) : null
      )}

      {/* Stage 9 & 10 upper golden buds */}
      <circle
        cx="53"
        cy="45"
        r={lit >= 9 ? 3.5 : 2.1}
        fill={lit >= 9 ? '#f4b876' : '#96afa9'}
        opacity={lit >= 9 ? 0.96 : 0.3}
      />
      <circle
        cx="75"
        cy="44"
        r={lit >= 10 ? 3.5 : 2.1}
        fill={lit >= 10 ? '#f4b876' : '#96afa9'}
        opacity={lit >= 10 ? 0.96 : 0.3}
      />

      {/* 100% Crown Blossom or growing sprout tip */}
      {complete ? (
        <g>
          <circle cx="64" cy="34" r="16" fill={`url(#${uid}-bloom)`} className="diorama-pulse" />
          {[
            [64, 26.5],
            [70.8, 31.4],
            [68.2, 39.2],
            [59.8, 39.2],
            [57.2, 31.4]
          ].map(([px, py], i) => (
            <circle
              key={i}
              cx={px}
              cy={py}
              r="4.5"
              fill="#fff6dc"
              stroke="#d99c4e"
              strokeWidth="0.85"
            />
          ))}
          <circle cx="64" cy="33.5" r="3.6" fill="#f3b63f" />
          <circle cx="51" cy="27" r="1.3" fill="#ffe082" opacity="0.9" />
          <circle cx="78" cy="29" r="1.1" fill="#ffe082" opacity="0.85" />
        </g>
      ) : (
        <g>
          <circle cx="64" cy={stemTopY} r="2.8" fill={lit > 0 ? '#5ec4a5' : '#85a69d'} opacity="0.9" />
          {lit === 0 ? (
            <path d="M64 95 C59 91, 57 88, 59 86 C62 87, 64 90, 64 95 Z" fill="#52a88c" opacity="0.88" />
          ) : null}
        </g>
      )}

      {/* Specular glass reflection & condensation drops */}
      <path
        d="M38 64 C38 41, 47 26, 59 21"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.76"
      />
      <path
        d="M90 54 C91 66, 91 76, 90 86"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.38"
      />
      <circle cx="88" cy="45" r="1.8" fill="#ffffff" opacity="0.84" />
      <circle cx="84.5" cy="53" r="1.1" fill="#ffffff" opacity="0.7" />
    </svg>
  );
};

/* --------------------------------------------------------------------------
   2. CONSTELLATION ORRERY SVG (Atmosphere Dark — 10 cyan stars + 100% aurora)
   -------------------------------------------------------------------------- */
const ConstellationSvg: React.FC<{ lit: number; complete: boolean; uid: string }> = ({ lit, complete, uid }) => {
  const nodes: Array<[number, number]> = [
    [35, 79],
    [45, 70],
    [56, 77],
    [66, 65],
    [78, 72],
    [90, 58],
    [80, 46],
    [66, 48],
    [54, 40],
    [42, 51]
  ];

  return (
    <svg className="diorama-svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-sky`} cx="50%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#1b3042" stopOpacity="0.92" />
          <stop offset="72%" stopColor="#0d1824" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#091018" stopOpacity="0.4" />
        </radialGradient>
        <linearGradient id={`${uid}-aurora`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#8bb8ad" />
          <stop offset="45%" stopColor="#94b6cc" />
          <stop offset="80%" stopColor="#b8cce0" />
          <stop offset="100%" stopColor="#edf3f7" />
        </linearGradient>
        <radialGradient id={`${uid}-polaris`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e6f0f7" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#9ab8cc" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#9ab8cc" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle astronomical base cradle */}
      <path d="M46 116 Q64 110 82 116" fill="none" stroke="#5d8ba3" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
      <line x1="64" y1="106" x2="64" y2="113" stroke="#5d8ba3" strokeWidth="1.5" opacity="0.65" />

      {/* Outer celestial sphere */}
      <circle cx="64" cy="61" r="45" fill={`url(#${uid}-sky)`} stroke="#7c9cb0" strokeWidth="1.4" strokeOpacity="0.72" />
      <circle cx="64" cy="61" r="39" fill="none" stroke="#39667a" strokeWidth="0.8" strokeDasharray="2.5 3.5" opacity="0.75" />
      <ellipse
        cx="64"
        cy="61"
        rx="41"
        ry="14"
        transform="rotate(-24 64 61)"
        fill="none"
        stroke="#a4becf"
        strokeWidth="0.85"
        opacity="0.34"
      />

      {/* Aurora halo ring intensifying with progress */}
      {lit > 0 ? (
        <circle
          cx="64"
          cy="61"
          r="43"
          fill="none"
          stroke={`url(#${uid}-aurora)`}
          strokeWidth={complete ? '3.8' : '2.2'}
          opacity={complete ? 0.96 : Number((0.28 + (lit / 10) * 0.62).toFixed(2))}
          className={complete ? 'diorama-pulse' : undefined}
        />
      ) : null}

      {/* Constellation rays connecting unlocked stars */}
      {nodes.slice(0, -1).map((pt, idx) => {
        const edgeLit = idx + 1 < lit;
        const next = nodes[idx + 1];
        return (
          <line
            key={idx}
            x1={pt[0]}
            y1={pt[1]}
            x2={next[0]}
            y2={next[1]}
            stroke={edgeLit ? '#bcd2e0' : '#2f4558'}
            strokeWidth={edgeLit ? '1.35' : '0.75'}
            strokeLinecap="round"
            opacity={edgeLit ? 0.9 : 0.4}
          />
        );
      })}
      {complete ? (
        <line
          x1={nodes[9][0]}
          y1={nodes[9][1]}
          x2={nodes[0][0]}
          y2={nodes[0][1]}
          stroke="#9ec4ba"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.9"
        />
      ) : null}

      {/* 10 Constellation stars */}
      {nodes.map(([nx, ny], idx) => {
        const isLit = idx < lit;
        const col = idx % 3 === 0 ? '#eef4f8' : idx % 3 === 1 ? '#b4cce0' : '#a8cfc5';
        if (!isLit) {
          return <circle key={idx} cx={nx} cy={ny} r="2.1" fill="#3c566b" opacity="0.72" />;
        }
        return (
          <g key={idx}>
            <circle cx={nx} cy={ny} r="6.8" fill={col} opacity="0.26" />
            <path
              d={`M${nx} ${ny - 4.2} Q${nx + 1} ${ny - 1} ${nx + 4.2} ${ny} Q${nx + 1} ${ny + 1} ${nx} ${ny + 4.2} Q${nx - 1} ${ny + 1} ${nx - 4.2} ${ny} Q${nx - 1} ${ny - 1} ${nx} ${ny - 4.2} Z`}
              fill={col}
            />
            <circle cx={nx} cy={ny} r="1.15" fill="#ffffff" />
          </g>
        );
      })}

      {/* 100% Center Polaris Star */}
      {complete ? (
        <g>
          <circle cx="64" cy="61" r="14" fill={`url(#${uid}-polaris)`} className="diorama-pulse" />
          <path
            d="M64 49 Q66 59 76 61 Q66 63 64 73 Q62 63 52 61 Q62 59 64 49 Z"
            fill="#ffffff"
            stroke="#bdd2e0"
            strokeWidth="0.7"
          />
        </g>
      ) : null}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   3. CHRISTMAS TREE SVG (Xmas Light & Dark — 10 bulbs bottom-up + 100% star)
   -------------------------------------------------------------------------- */
const ChristmasTreeSvg: React.FC<{ lit: number; complete: boolean; isDark: boolean; uid: string }> = ({
  lit,
  complete,
  isDark,
  uid
}) => {
  // Ordered bottom-to-top so ornaments illuminate progressively upward
  const bulbs = [
    { cx: 44, cy: 99, c: '#ff6b74' },
    { cx: 64, cy: 102, c: '#ffd966' },
    { cx: 84, cy: 99, c: '#6cf0b3' },
    { cx: 52, cy: 84, c: '#ffd966' },
    { cx: 76, cy: 84, c: '#ff6b74' },
    { cx: 64, cy: 76, c: '#fff0a6' },
    { cx: 51, cy: 65, c: '#6cf0b3' },
    { cx: 77, cy: 65, c: '#ffd966' },
    { cx: 58, cy: 49, c: '#ff6b74' },
    { cx: 70, cy: 49, c: '#ffe885' }
  ];

  return (
    <svg className="diorama-svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-t1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b6b47" />
          <stop offset="100%" stopColor="#0f472e" />
        </linearGradient>
        <linearGradient id={`${uid}-t2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#238257" />
          <stop offset="100%" stopColor="#14583a" />
        </linearGradient>
        <linearGradient id={`${uid}-t3`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f9c69" />
          <stop offset="100%" stopColor="#1a6c47" />
        </linearGradient>
        <radialGradient id={`${uid}-star-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe899" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#ffc84d" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffc84d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft snow shadow */}
      <ellipse cx="64" cy="118" rx="38" ry="5.5" fill={isDark ? 'rgba(0, 0, 0, 0.36)' : 'rgba(92, 68, 42, 0.14)'} />

      {/* Trunk */}
      <rect x="57" y="105" width="14" height="13" rx="2.5" fill="#6b3e21" />

      {/* 3 Layered Pine Tiers */}
      <path d="M64 62 L22 108 Q64 116 106 108 Z" fill={`url(#${uid}-t1)`} />
      <path d="M64 42 L32 84 Q64 92 96 84 Z" fill={`url(#${uid}-t2)`} />
      <path d="M64 25 L43 59 Q64 66 85 59 Z" fill={`url(#${uid}-t3)`} />

      {/* Soft snow dusting on pine tiers */}
      <path
        d="M27 104 Q45 109 64 108 Q83 109 101 104"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity={isDark ? 0.78 : 0.92}
      />
      <path
        d="M36 80 Q50 85 64 84 Q78 85 92 80"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity={isDark ? 0.8 : 0.94}
      />
      <path
        d="M46 56 Q55 60 64 59 Q73 60 82 56"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity={isDark ? 0.82 : 0.95}
      />

      {/* Warm golden fairy-light garlands */}
      <path
        d="M36 96 Q64 105 92 94"
        fill="none"
        stroke="#f7cf6a"
        strokeWidth="1.15"
        strokeDasharray="2 2.5"
        opacity={lit >= 1 ? 0.8 : 0.3}
      />
      <path
        d="M43 75 Q64 83 85 73"
        fill="none"
        stroke="#f7cf6a"
        strokeWidth="1.1"
        strokeDasharray="2 2.5"
        opacity={lit >= 4 ? 0.82 : 0.3}
      />
      <path
        d="M50 53 Q64 59 78 52"
        fill="none"
        stroke="#f7cf6a"
        strokeWidth="1.05"
        strokeDasharray="2 2.5"
        opacity={lit >= 8 ? 0.85 : 0.3}
      />

      {/* 10 Progressive Ornaments / Bulbs */}
      {bulbs.map((b, idx) => {
        const isLit = idx < lit;
        if (isLit) {
          return (
            <g key={idx}>
              <circle cx={b.cx} cy={b.cy} r="7.5" fill={b.c} opacity={isDark ? 0.34 : 0.28} />
              <circle cx={b.cx} cy={b.cy} r="3.8" fill={b.c} />
              <circle cx={b.cx - 1.1} cy={b.cy - 1.1} r="1.1" fill="#ffffff" opacity="0.88" />
            </g>
          );
        }
        return (
          <circle
            key={idx}
            cx={b.cx}
            cy={b.cy}
            r="3"
            fill={isDark ? '#274437' : '#35614d'}
            opacity="0.72"
          />
        );
      })}

      {/* Top Star */}
      {complete ? (
        <g>
          <circle cx="64" cy="19" r="17" fill={`url(#${uid}-star-glow)`} className="diorama-pulse" />
          <path
            d="M64 6 L67.6 14.8 L77 15.4 L69.8 21.5 L72.1 30.8 L64 25.7 L55.9 30.8 L58.2 21.5 L51 15.4 L60.4 14.8 Z"
            fill="#ffe580"
            stroke="#c4871d"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="18.5" r="2.2" fill="#ffffff" opacity="0.8" />
        </g>
      ) : (
        <path
          d="M64 8.5 L66.9 15.6 L74.4 16.1 L68.7 21 L70.5 28.4 L64 24.4 L57.5 28.4 L59.3 21 L53.6 16.1 L61.1 15.6 Z"
          fill={isDark ? '#546862' : '#a89f8d'}
          opacity="0.56"
          stroke={isDark ? '#3a4b46' : '#857c6c'}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   4A. KYOTO LIGHT SVG (Bình gốm Bizen cắm cành đào — 10 hoa đào + 100% dải lụa chúc phúc)
   -------------------------------------------------------------------------- */
const KyotoLightDioramaSvg: React.FC<{ lit: number; complete: boolean; uid: string }> = ({
  lit,
  complete,
  uid
}) => {
  const blossoms: Array<{ cx: number; cy: number; s: number }> = [
    { cx: 52, cy: 70, s: 0.92 },
    { cx: 76, cy: 65, s: 0.96 },
    { cx: 40, cy: 55, s: 0.95 },
    { cx: 63, cy: 54, s: 1.04 },
    { cx: 88, cy: 52, s: 0.94 },
    { cx: 48, cy: 40, s: 0.96 },
    { cx: 75, cy: 38, s: 1.0 },
    { cx: 34, cy: 39, s: 0.86 },
    { cx: 95, cy: 36, s: 0.9 },
    { cx: 64, cy: 25, s: 1.12 }
  ];

  return (
    <svg className="diorama-svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-bizen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9c6a4a" />
          <stop offset="48%" stopColor="#774b32" />
          <stop offset="100%" stopColor="#4c2d1d" />
        </linearGradient>
        <radialGradient id={`${uid}-sakura-halo`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#f9c6d6" stopOpacity="0.46" />
          <stop offset="62%" stopColor="#f7d7a6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#f9c6d6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft blush radial glow */}
      <circle cx="64" cy="54" r="46" fill={`url(#${uid}-sakura-halo)`} />

      {/* Ground shadow under Bizen vase */}
      <ellipse cx="64" cy="117" rx="30" ry="4.6" fill="rgba(76, 45, 29, 0.16)" />

      {/* Graceful budding sakura branches emerging from Bizen vase */}
      <path d="M62 82 C54 66, 44 54, 31 38" fill="none" stroke="#5b3a2e" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M65 82 C68 62, 74 44, 96 34" fill="none" stroke="#5b3a2e" strokeWidth="3.1" strokeLinecap="round" />
      <path d="M63 72 C62 52, 62 38, 64 23" fill="none" stroke="#5b3a2e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M49 58 C46 48, 46 43, 49 36" fill="none" stroke="#5b3a2e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M76 54 C80 46, 84 41, 89 35" fill="none" stroke="#5b3a2e" strokeWidth="1.7" strokeLinecap="round" />

      {/* 100% Blessing Silk Ribbon (Dải lụa chúc phúc) tied to branch */}
      {complete ? (
        <g>
          <path
            d="M84 48 C92 56, 98 68, 95 82 C92 78, 88 78, 85 83 C87 70, 84 58, 79 50 Z"
            fill="#c43131"
            opacity="0.92"
          />
          <path d="M84 53 C89 61, 91 69, 90 78" fill="none" stroke="#f0c26c" strokeWidth="0.9" opacity="0.82" />
          <circle cx="81.5" cy="49" r="2.4" fill="#d99a3a" />
        </g>
      ) : null}

      {/* Bizen Ceramic Vase (Bình gốm Bizen) */}
      <path
        d="M52 80 C52 84, 44 90, 44 101 C44 111, 52 116, 64 116 C76 116, 84 111, 84 101 C84 90, 76 84, 76 80 Z"
        fill={`url(#${uid}-bizen)`}
        stroke="#462819"
        strokeWidth="1.1"
      />
      {/* Ceramic neck rim & glaze highlight */}
      <ellipse cx="64" cy="80" rx="12.5" ry="3.2" fill="#8b5a3c" stroke="#462819" strokeWidth="1" />
      <ellipse cx="64" cy="80" rx="8.8" ry="1.8" fill="#3a2013" />
      <path d="M51 94 C50 100, 52 106, 56 110" fill="none" stroke="#c89a74" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      {/* Decorative cord around vase neck */}
      <path d="M52 84 Q64 87 76 84" fill="none" stroke="#c43131" strokeWidth="1.5" opacity="0.85" />

      {/* 10 Progressive Sakura Blossoms */}
      {blossoms.map((b, idx) => {
        const unlocked = idx < lit;
        if (!unlocked) {
          return (
            <ellipse
              key={idx}
              cx={b.cx}
              cy={b.cy}
              rx={2.3 * b.s}
              ry={3.2 * b.s}
              transform={`rotate(-22 ${b.cx} ${b.cy})`}
              fill="#d5a6b5"
              opacity="0.58"
            />
          );
        }
        return (
          <g key={idx} transform={`translate(${b.cx} ${b.cy}) scale(${b.s})`}>
            {complete && idx === 9 ? (
              <circle cx="0" cy="0" r="11" fill="#f9c6d6" opacity="0.4" className="diorama-pulse" />
            ) : null}
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-4.1"
                rx="2.6"
                ry="3.7"
                transform={`rotate(${deg})`}
                fill={idx % 2 === 0 ? '#f7b2c7' : '#ee94b1'}
                stroke="#c94a7c"
                strokeWidth="0.42"
              />
            ))}
            <circle cx="0" cy="0" r="1.75" fill="#e6b655" />
          </g>
        );
      })}

      {/* Floating petals at 100% */}
      {complete ? (
        <g opacity="0.85">
          <ellipse cx="26" cy="68" rx="3.2" ry="1.8" transform="rotate(28 26 68)" fill="#f49fb8" />
          <ellipse cx="104" cy="58" rx="2.9" ry="1.6" transform="rotate(-24 104 58)" fill="#f9c2d3" />
          <ellipse cx="38" cy="86" rx="2.6" ry="1.5" transform="rotate(40 38 86)" fill="#e586a2" />
        </g>
      ) : null}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   4B. KYOTO DARK SVG (Đài sen & Đèn lồng Chochin — 10 hoa đăng + 100% đèn lồng rực sáng)
   -------------------------------------------------------------------------- */
const KyotoDarkDioramaSvg: React.FC<{ lit: number; complete: boolean; uid: string }> = ({
  lit,
  complete,
  uid
}) => {
  // 10 progressive lotus water lanterns arranged across the tranquil night lake
  const lanterns: Array<{ cx: number; cy: number; s: number }> = [
    { cx: 24, cy: 96, s: 0.85 },
    { cx: 42, cy: 103, s: 0.92 },
    { cx: 64, cy: 106, s: 1.0 },
    { cx: 86, cy: 103, s: 0.92 },
    { cx: 104, cy: 96, s: 0.85 },
    { cx: 33, cy: 86, s: 0.78 },
    { cx: 53, cy: 90, s: 0.86 },
    { cx: 75, cy: 90, s: 0.86 },
    { cx: 95, cy: 86, s: 0.78 },
    { cx: 64, cy: 80, s: 0.9 }
  ];

  return (
    <svg className="diorama-svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-chochin-glow`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#ffe59e" stopOpacity={complete ? 0.86 : 0.42} />
          <stop offset="52%" stopColor="#e8b45a" stopOpacity={complete ? 0.28 : 0.12} />
          <stop offset="100%" stopColor="#e8b45a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-chochin-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={complete ? '#fff4c9' : '#e6c59c'} />
          <stop offset="50%" stopColor={complete ? '#e8b45a' : '#b88558'} />
          <stop offset="100%" stopColor={complete ? '#d96560' : '#7a4542'} />
        </linearGradient>
      </defs>

      {/* Warm lantern aura */}
      <circle
        cx="64"
        cy="46"
        r={complete ? 42 : 30}
        fill={`url(#${uid}-chochin-glow)`}
        className={complete ? 'diorama-pulse' : undefined}
      />

      {/* Hanging Kyoto Chochin Paper Lantern */}
      <path d="M22 16 Q64 24 106 16" fill="none" stroke="rgba(232, 180, 90, 0.36)" strokeWidth="1.2" />
      <line x1="64" y1="20" x2="64" y2="27" stroke="#e8b45a" strokeWidth="1.4" />
      <rect x="55" y="26.5" width="18" height="3.6" rx="1.4" fill="#2c201e" stroke="#e8b45a" strokeWidth="0.6" />
      <rect
        x="48"
        y="30"
        width="32"
        height="34"
        rx="14"
        fill={`url(#${uid}-chochin-body)`}
        stroke={complete ? '#f7d58b' : '#8f6b56'}
        strokeWidth="1.2"
        opacity={complete ? 1 : 0.72 + lit * 0.025}
      />
      <path d="M49.5 40 H78.5 M48.5 47 H79.5 M49.5 54 H78.5" stroke="rgba(78, 30, 22, 0.32)" strokeWidth="1" />
      <rect x="56" y="63.5" width="16" height="3.4" rx="1.3" fill="#2c201e" stroke="#e8b45a" strokeWidth="0.6" />
      <line x1="64" y1="67" x2="64" y2="74" stroke={complete ? '#f5cb73' : '#b0835a'} strokeWidth="1.8" strokeLinecap="round" />

      {/* Night lake water horizon & ripples */}
      <ellipse cx="64" cy="98" rx="52" ry="18" fill="rgba(16, 25, 42, 0.78)" stroke="rgba(232, 180, 90, 0.16)" strokeWidth="0.9" />
      <line x1="36" y1="95" x2="92" y2="95" stroke="rgba(232, 180, 90, 0.18)" strokeWidth="0.8" />
      <line x1="46" y1="112" x2="82" y2="112" stroke="rgba(232, 180, 90, 0.14)" strokeWidth="0.8" />

      {/* 10 Progressive Floating Lotus Water Lanterns (Hoa Đăng) */}
      {lanterns.map((lt, idx) => {
        const isLit = idx < lit;
        return (
          <g key={idx} transform={`translate(${lt.cx} ${lt.cy}) scale(${lt.s})`}>
            {isLit ? (
              <>
                <circle cx="0" cy="-1" r="8.5" fill="#e8b45a" opacity="0.28" />
                <path d="M-7 2 Q-3.5 -3.5 0 1 Q3.5 -3.5 7 2 Q0 5 -7 2 Z" fill="#e89ab2" />
                <rect x="-2.2" y="-4" width="4.4" height="5.2" rx="1.6" fill="#fff4c4" />
                <circle cx="0" cy="-1.5" r="1.2" fill="#ffffff" />
              </>
            ) : (
              <path
                d="M-5.5 2 Q-2.8 -2.2 0 1 Q2.8 -2.2 5.5 2 Q0 4.2 -5.5 2 Z"
                fill="none"
                stroke="#6b768f"
                strokeWidth="0.9"
                opacity="0.6"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   5. MINIMALIST RING SVG (Clean Light & Dark — 10 precision milestone segments)
   -------------------------------------------------------------------------- */
const MinimalRingSvg: React.FC<{ lit: number; complete: boolean; exactPct: number; isDark: boolean; uid: string }> = ({
  lit,
  complete,
  exactPct,
  isDark,
  uid
}) => {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - Math.max(0, Math.min(100, exactPct)) / 100);

  return (
    <svg className="diorama-svg" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isDark ? '#60a5fa' : '#2563eb'} />
          <stop offset="100%" stopColor={isDark ? '#34d399' : '#0ea5e9'} />
        </linearGradient>
      </defs>

      {/* Track ring */}
      <circle
        cx="64"
        cy="64"
        r={r}
        fill="none"
        stroke={isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(15, 23, 42, 0.1)'}
        strokeWidth="6.5"
      />

      {/* Smooth progress arc */}
      <circle
        cx="64"
        cy="64"
        r={r}
        fill="none"
        stroke={`url(#${uid}-ring)`}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 64 64)"
      />

      {/* 10 radial milestone dots */}
      {Array.from({ length: 10 }, (_, idx) => {
        const angle = ((idx + 1) * 36 - 90) * (Math.PI / 180);
        const x = 64 + 52 * Math.cos(angle);
        const y = 64 + 52 * Math.sin(angle);
        const unlocked = idx < lit;
        return (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r={unlocked ? 2.8 : 1.9}
            fill={unlocked ? (isDark ? '#38bdf8' : '#2563eb') : (isDark ? '#475569' : '#cbd5e1')}
            opacity={unlocked ? 0.95 : 0.6}
          />
        );
      })}

      {/* Center milestone emblem */}
      <circle
        cx="64"
        cy="64"
        r="24"
        fill={complete ? (isDark ? 'rgba(52, 211, 153, 0.18)' : 'rgba(16, 185, 129, 0.12)') : (isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(37, 99, 235, 0.06)')}
      />
      {complete ? (
        <path
          d="M54 64.5 L61 71.5 L75 56.5"
          fill="none"
          stroke={isDark ? '#34d399' : '#059669'}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <text
          x="64"
          y="69"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill={isDark ? '#e2e8f0' : '#1e293b'}
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {lit}/10
        </text>
      )}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   MILESTONE NODE MICRO-ICON (10%..90% vs 100% crown per theme)
   -------------------------------------------------------------------------- */
const MilestoneNodeIcon: React.FC<{
  variant: DioramaVariant;
  milestone: number;
  achieved: boolean;
}> = ({ variant, milestone, achieved }) => {
  const isFinal = milestone === 10;

  if (variant === 'terrarium') {
    if (isFinal) {
      return (
        <svg viewBox="0 0 24 24" className="diorama-node-svg" aria-hidden="true">
          <g fill={achieved ? '#f59e0b' : 'currentColor'} opacity={achieved ? 1 : 0.45}>
            <circle cx="12" cy="6.5" r="3.2" />
            <circle cx="17.2" cy="10.3" r="3.2" />
            <circle cx="15.2" cy="16.4" r="3.2" />
            <circle cx="8.8" cy="16.4" r="3.2" />
            <circle cx="6.8" cy="10.3" r="3.2" />
          </g>
          <circle cx="12" cy="12" r="2.8" fill={achieved ? '#fffbeb' : '#ffffff'} />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 20 20" className="diorama-node-svg" aria-hidden="true">
        {achieved ? (
          <path
            d="M16 4 C9.5 4, 5 8.5, 4.5 15.5 C11.5 15, 16 10.5, 16 4 Z"
            fill="currentColor"
          />
        ) : (
          <path
            d="M14.5 5.5 C10 5.8, 6.5 9.2, 6 14 C10.8 13.5, 14.2 10, 14.5 5.5 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        )}
      </svg>
    );
  }

  if (variant === 'constellation') {
    if (isFinal) {
      return (
        <svg viewBox="0 0 24 24" className="diorama-node-svg" aria-hidden="true">
          <path
            d="M12 2.5 Q13.8 10.2 21.5 12 Q13.8 13.8 12 21.5 Q10.2 13.8 2.5 12 Q10.2 10.2 12 2.5 Z"
            fill={achieved ? '#d6e6f2' : 'none'}
            stroke="currentColor"
            strokeWidth={achieved ? '0.8' : '1.4'}
          />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 20 20" className="diorama-node-svg" aria-hidden="true">
        <path
          d="M10 3 Q11.4 8.6 17 10 Q11.4 11.4 10 17 Q8.6 11.4 3 10 Q8.6 8.6 10 3 Z"
          fill={achieved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={achieved ? '0.6' : '1.3'}
        />
      </svg>
    );
  }

  if (variant === 'xmas-light' || variant === 'xmas-dark') {
    if (isFinal) {
      return (
        <svg viewBox="0 0 24 24" className="diorama-node-svg" aria-hidden="true">
          <path
            d="M12 2.8 L14.8 9.2 L21.6 9.8 L16.4 14.3 L18 21 L12 17.4 L6 21 L7.6 14.3 L2.4 9.8 L9.2 9.2 Z"
            fill={achieved ? '#fbbf24' : 'none'}
            stroke="currentColor"
            strokeWidth={achieved ? '0.9' : '1.4'}
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    const isWarmGold = milestone % 2 === 0;
    return (
      <svg viewBox="0 0 20 20" className="diorama-node-svg" aria-hidden="true">
        <rect x="8.2" y="2.8" width="3.6" height="2.2" rx="0.8" fill="currentColor" opacity="0.7" />
        <circle
          cx="10"
          cy="11.4"
          r="5.4"
          fill={achieved ? (isWarmGold ? '#f59e0b' : '#e11d48') : 'none'}
          stroke="currentColor"
          strokeWidth={achieved ? '0.7' : '1.5'}
        />
        {achieved ? <circle cx="8.3" cy="9.7" r="1.3" fill="#ffffff" opacity="0.8" /> : null}
      </svg>
    );
  }

  if (variant === 'kyoto-light') {
    if (isFinal) {
      return (
        <svg viewBox="0 0 24 24" className="diorama-node-svg" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="12"
              cy="6.4"
              rx="3"
              ry="4.4"
              transform={`rotate(${deg} 12 12)`}
              fill={achieved ? '#e05a84' : 'none'}
              stroke="currentColor"
              strokeWidth={achieved ? '0.6' : '1.3'}
            />
          ))}
          <circle cx="12" cy="12" r="2.4" fill={achieved ? '#f6cf6b' : 'currentColor'} opacity={achieved ? 1 : 0.45} />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 20 20" className="diorama-node-svg" aria-hidden="true">
        {achieved ? (
          <g>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="10"
                cy="6.2"
                rx="2.3"
                ry="3.4"
                transform={`rotate(${deg} 10 10)`}
                fill="currentColor"
              />
            ))}
            <circle cx="10" cy="10" r="1.7" fill="#f6cf6b" />
          </g>
        ) : (
          <ellipse
            cx="10"
            cy="10"
            rx="2.6"
            ry="3.8"
            transform="rotate(-20 10 10)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        )}
      </svg>
    );
  }

  if (variant === 'kyoto-dark') {
    if (isFinal) {
      return (
        <svg viewBox="0 0 24 24" className="diorama-node-svg" aria-hidden="true">
          <rect x="8.5" y="3.5" width="7" height="2.2" rx="1" fill="currentColor" />
          <rect
            x="6.5"
            y="6"
            width="11"
            height="12.5"
            rx="5"
            fill={achieved ? '#e8b45a' : 'none'}
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect x="9" y="18.8" width="6" height="2" rx="0.8" fill="currentColor" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 20 20" className="diorama-node-svg" aria-hidden="true">
        {achieved ? (
          <g>
            <path d="M3.5 13.5 Q6.8 8.2 10 12 Q13.2 8.2 16.5 13.5 Q10 16.2 3.5 13.5 Z" fill="currentColor" />
            <path d="M10 4.5 C11.5 6.8 11.5 8.8 10 10.4 C8.5 8.8 8.5 6.8 10 4.5 Z" fill="#fff4c4" />
          </g>
        ) : (
          <path
            d="M4.5 13 Q7.2 9 10 12 Q12.8 9 15.5 13 Q10 15.4 4.5 13 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
          />
        )}
      </svg>
    );
  }

  // Clean / Minimalist
  if (isFinal) {
    return (
      <svg viewBox="0 0 24 24" className="diorama-node-svg" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill={achieved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M8.5 12.2 L10.9 14.6 L15.8 9.6"
          fill="none"
          stroke={achieved ? '#ffffff' : 'currentColor'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className="diorama-node-svg" aria-hidden="true">
      <circle
        cx="10"
        cy="10"
        r={achieved ? 4.4 : 3.4}
        fill={achieved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
};

/* --------------------------------------------------------------------------
   MAIN COMPONENT
   -------------------------------------------------------------------------- */
export const SubjectProgressDiorama: React.FC<SubjectProgressDioramaProps> = ({
  done,
  total,
  unit = 'câu',
  forceVariant
}) => {
  const { theme, themePack, themeMode } = useApp();
  const uid = useId().replace(/:/g, '');
  const [domPack, setDomPack] = useState<string | null>(() =>
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme-pack') : null
  );

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const read = () => setDomPack(document.documentElement.getAttribute('data-theme-pack'));
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme-pack'] });
    return () => obs.disconnect();
  }, [themePack, themeMode]);

  const variant: DioramaVariant = forceVariant || resolveVariant(theme, themePack, themeMode, domPack);
  const meta = VARIANT_META[variant];
  const isDark = variant === 'constellation' || variant.endsWith('-dark');

  const safeTotal = Math.max(0, Math.floor(total || 0));
  const safeDone = Math.max(0, Math.min(safeTotal, Math.floor(done || 0)));

  const { exactPct, displayPct, lit, remainingToNext, milestones } = useMemo(() => {
    const exact = safeTotal > 0 ? Math.min(100, (safeDone / safeTotal) * 100) : 0;
    const disp =
      safeTotal === 0 || safeDone === 0
        ? 0
        : safeDone >= safeTotal
          ? 100
          : Math.min(99, Math.round(exact));

    const list = Array.from({ length: 10 }, (_, idx) => {
      const m = idx + 1;
      const target = safeTotal > 0 ? (m === 10 ? safeTotal : Math.ceil((m * safeTotal) / 10)) : 0;
      const achieved = safeTotal > 0 && safeDone >= target;
      return {
        m,
        pct: m * 10,
        target,
        achieved
      };
    });

    const achievedCount = list.filter((item) => item.achieved).length;
    const nextItem = list.find((item) => !item.achieved);
    const rem = nextItem ? Math.max(1, nextItem.target - safeDone) : 0;

    return {
      exactPct: exact,
      displayPct: disp,
      lit: achievedCount,
      remainingToNext: rem,
      milestones: list
    };
  }, [safeDone, safeTotal]);

  const complete = safeTotal > 0 && lit >= 10;

  return (
    <section
      className={`subject-diorama-banner is-${variant}${complete ? ' is-complete' : ''}`}
      data-diorama-variant={variant}
      aria-label={meta.ariaLabel}
    >
      {/* Left: Seamless Floating SVG Artwork + Ambient Radial Glow (ZERO square box) */}
      <div className="diorama-visual" aria-hidden="true">
        {variant === 'terrarium' ? (
          <TerrariumSvg lit={lit} complete={complete} uid={uid} />
        ) : variant === 'constellation' ? (
          <ConstellationSvg lit={lit} complete={complete} uid={uid} />
        ) : variant === 'xmas-light' || variant === 'xmas-dark' ? (
          <ChristmasTreeSvg lit={lit} complete={complete} isDark={isDark} uid={uid} />
        ) : variant === 'kyoto-light' ? (
          <KyotoLightDioramaSvg lit={lit} complete={complete} uid={uid} />
        ) : variant === 'kyoto-dark' ? (
          <KyotoDarkDioramaSvg lit={lit} complete={complete} uid={uid} />
        ) : (
          <MinimalRingSvg lit={lit} complete={complete} exactPct={exactPct} isDark={isDark} uid={uid} />
        )}
      </div>

      {/* Right: Clean 2-Tier Content (No duplicated Accuracy/Wrong stats) */}
      <div className="diorama-body">
        {/* Tier 1: Eyebrow + Big % / Fraction (left) & Milestone Status Pill (right) */}
        <div className="diorama-top">
          <div className="diorama-heading">
            <span className="diorama-eyebrow">{meta.eyebrow}</span>
            <div className="diorama-metric-row">
              <span className="diorama-pct">{displayPct}%</span>
              <span className="diorama-fraction">
                {safeDone} / {safeTotal} {unit}
              </span>
            </div>
          </div>
          <span className="diorama-stage-pill">
            <StagePillSvgIcon variant={variant} />
            <span>
              {lit} / 10 {meta.pillUnit}
            </span>
          </span>
        </div>

        {/* Tier 2: Full-width 10-Milestone Artistic Track + Single Micro-Text */}
        <div className="diorama-track-wrap">
          <div
            className="diorama-milestone-track"
            role="progressbar"
            aria-label={meta.ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={displayPct}
          >
            <div className="diorama-rail" aria-hidden="true">
              <div
                className="diorama-rail-fill"
                style={{ width: `${exactPct.toFixed(2)}%` }}
              />
            </div>

            {milestones.map((item) => {
              const tipText =
                safeTotal > 0
                  ? `Mốc ${item.pct}% · ${item.target} ${unit}`
                  : `Mốc ${item.pct}%`;
              return (
                <div
                  key={item.m}
                  className={`diorama-node${item.achieved ? ' is-achieved' : ''}${item.m === 10 ? ' is-final' : ''}`}
                  style={{ left: `${item.pct}%` }}
                  tabIndex={0}
                  role="img"
                  aria-label={tipText}
                  title={tipText}
                >
                  <MilestoneNodeIcon
                    variant={variant}
                    milestone={item.m}
                    achieved={item.achieved}
                  />
                  <span className="diorama-node-tip" aria-hidden="true">
                    {tipText}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="diorama-micro-hint">
            {safeTotal === 0
              ? 'Chưa có câu hỏi trong ngân hàng.'
              : complete
                ? 'Đã hoàn thành toàn bộ ngân hàng!'
                : `Còn ${remainingToNext} ${unit} tới mốc tiếp theo`}
          </p>
        </div>
      </div>
    </section>
  );
};

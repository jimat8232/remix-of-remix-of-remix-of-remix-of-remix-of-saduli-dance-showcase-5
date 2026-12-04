const css = `
@keyframes wd-sway { 0%,100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
@keyframes wd-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes wd-heart { 0% { opacity: 0; transform: translateY(6px) scale(.6); } 30% { opacity: 1; } 100% { opacity: 0; transform: translateY(-34px) scale(1.15); } }
@keyframes wd-glow { 0%,100% { opacity: .45; } 50% { opacity: .9; } }
@keyframes wd-petal { 0% { opacity: 0; transform: translate(0,-10px) rotate(0); } 15% { opacity: .9; } 100% { opacity: 0; transform: translate(18px,190px) rotate(260deg); } }
.wd-sway { transform-box: fill-box; transform-origin: 50% 0%; animation: wd-sway 5s ease-in-out infinite; }
.wd-bob { animation: wd-bob 3.2s ease-in-out infinite; }
.wd-bob-2 { animation: wd-bob 3.6s ease-in-out -1.4s infinite; }
.wd-heart { transform-box: fill-box; transform-origin: center; animation: wd-heart 3.4s ease-out infinite; }
.wd-glow { animation: wd-glow 3s ease-in-out infinite; }
.wd-petal { transform-box: fill-box; animation: wd-petal 7s linear infinite; }
@media (prefers-reduced-motion: reduce) { .wd-sway,.wd-bob,.wd-bob-2,.wd-heart,.wd-glow,.wd-petal { animation: none; } }
`;

const petals = [80, 190, 300, 420, 540, 660, 770, 880].map((x, i) => ({ x, d: `${-i * 0.9}s` }));

function Couple({ x, y, scale = 1, cls, groom = "#1E3A5F", dress = "#FFF7F0" }: { x: number; y: number; scale?: number; cls: string; groom?: string; dress?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={cls}>
        {/* Pria */}
        <circle cx="-12" cy="-62" r="8" fill="#E8B48A" />
        <path d="M-21 -66 q9 -10 18 0 v-3 q-9 -8 -18 0z" fill="#2B1B12" />
        <rect x="-20" y="-80" width="16" height="6" rx="2" fill="#B8862B" />
        <path d="M-24 -52 h24 l2 38 h-28z" fill={groom} />
        <path d="M-12 -52 l-3 10 3 4 3 -4z" fill="#F5E6C8" />
        <rect x="-22" y="-14" width="8" height="16" fill="#152A45" />
        <rect x="-10" y="-14" width="8" height="16" fill="#152A45" />
        {/* Wanita */}
        <circle cx="12" cy="-62" r="8" fill="#F0C29D" />
        <path d="M2 -66 q10 -14 20 0 q2 10 -2 14 q-2 -12 -8 -14 q-6 2 -8 14 q-4 -4 -2 -14z" fill="#2B1B12" />
        <path d="M4 -74 q8 -8 16 0" stroke="#E7B94A" strokeWidth="3" fill="none" />
        <path d="M5 -52 h14 l14 54 h-42z" fill={dress} stroke="#E9C9A8" strokeWidth="1" />
        <path d="M4 -66 q-14 30 -10 68 l6 0 q-2 -36 6 -60z" fill="#FFFFFF" opacity=".55" />
        {/* Gandengan tangan & buket */}
        <path d="M0 -40 q0 6 4 6" stroke="#E8B48A" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="5" cy="-33" r="5" fill="#F472B6" />
        <circle cx="9" cy="-36" r="3.5" fill="#FBCFE8" />
      </g>
      <path className="wd-heart" style={{ animationDelay: cls === "wd-bob" ? "0s" : "-1.7s" }} d="M0 -96 c-4 -6 -12 -2 -8 4 l8 8 8 -8 c4 -6 -4 -10 -8 -4z" fill="#F43F5E" />
    </g>
  );
}

/** Pelaminan beranimasi dengan dua pasang pengantin untuk banner wedding */
export function WeddingStageScene() {
  return (
    <div className="pointer-events-none relative mx-auto w-full max-w-5xl select-none overflow-hidden" aria-hidden="true">
      <style>{css}</style>
      <svg viewBox="0 0 960 230" preserveAspectRatio="xMidYMax meet" className="block h-[170px] w-full sm:h-[210px] md:h-[250px]">
        <defs>
          <linearGradient id="wd-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF1C9" />
            <stop offset="50%" stopColor="#E3B04B" />
            <stop offset="100%" stopColor="#9A6A22" />
          </linearGradient>
          <linearGradient id="wd-backdrop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCE7EF" />
            <stop offset="100%" stopColor="#F6CFDC" />
          </linearGradient>
          <radialGradient id="wd-halo" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="#FFF3D6" stopOpacity=".95" />
            <stop offset="100%" stopColor="#FFF3D6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="480" cy="140" rx="330" ry="110" fill="url(#wd-halo)" className="wd-glow" />

        {/* Pelaminan: lengkung & panel */}
        <path d="M250 205 V105 Q480 -10 710 105 V205z" fill="url(#wd-backdrop)" stroke="url(#wd-gold)" strokeWidth="6" />
        <path d="M290 205 V115 Q480 25 670 115 V205" fill="none" stroke="url(#wd-gold)" strokeWidth="2.5" strokeDasharray="6 5" />
        {[330, 405, 480, 555, 630].map((x) => (
          <path key={x} d={`M${x} 60 q-6 14 0 28 q6 -14 0 -28z`} fill="url(#wd-gold)" opacity=".8" />
        ))}
        {/* Tirai bergoyang */}
        <path className="wd-sway" d="M250 100 q40 50 30 105 h-30z" fill="#FFFFFF" opacity=".85" />
        <path className="wd-sway" style={{ animationDelay: "-2.5s" }} d="M710 100 q-40 50 -30 105 h30z" fill="#FFFFFF" opacity=".85" />
        {/* Rangkaian bunga */}
        {[[262, 104], [300, 70], [360, 44], [420, 32], [540, 32], [600, 44], [660, 70], [698, 104]].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="11" fill={i % 2 ? "#F9A8D4" : "#FFFFFF"} stroke="#F472B6" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="4" fill="#E3B04B" />
          </g>
        ))}
        <circle cx="480" cy="28" r="16" fill="#FFFFFF" stroke="url(#wd-gold)" strokeWidth="3" />
        <path d="M480 22 c-3 -5 -10 -2 -7 3 l7 7 7 -7 c3 -5 -4 -8 -7 -3z" fill="#F43F5E" />

        {/* Kursi pelaminan */}
        <path d="M410 200 v-62 q30 -26 60 0 v62z" fill="url(#wd-gold)" opacity=".9" />
        <path d="M490 200 v-62 q30 -26 60 0 v62z" fill="url(#wd-gold)" opacity=".9" />

        {/* Panggung */}
        <rect x="220" y="200" width="520" height="14" rx="3" fill="url(#wd-gold)" />
        <rect x="200" y="212" width="560" height="18" rx="3" fill="#F3D9C4" />

        {/* Vas bunga samping */}
        {[230, 730].map((x) => (
          <g key={x}>
            <path d={`M${x - 10} 200 l4 -24 h12 l4 24z`} fill="url(#wd-gold)" />
            <circle cx={x - 8} cy="168" r="9" fill="#F9A8D4" />
            <circle cx={x + 8} cy="166" r="9" fill="#FFFFFF" />
            <circle cx={x} cy="156" r="10" fill="#FB7185" />
          </g>
        ))}

        {/* Pasangan 1 di pelaminan, pasangan 2 di depan */}
        <Couple x={480} y={200} cls="wd-bob" />
        <Couple x={150} y={226} scale={0.85} cls="wd-bob-2" groom="#7C2D3A" dress="#FDE8EF" />
        <Couple x={820} y={226} scale={0.85} cls="wd-bob-2" groom="#3F5E3A" dress="#FFF4E0" />

        {petals.map((p) => (
          <ellipse key={p.x} className="wd-petal" style={{ animationDelay: p.d }} cx={p.x} cy="6" rx="4" ry="2.4" fill="#F9A8D4" />
        ))}
      </svg>
    </div>
  );
}

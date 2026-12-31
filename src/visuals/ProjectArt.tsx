import type { ReactNode } from "react";

/** Original vector art direction for each studio concept. Swap for real screenshots when available. */
const F = "var(--font-display)";
const S = "var(--font-serif)";
const M = "var(--font-mono)";

type TP = { x: number; y: number; s: number; f?: string; c: string; a?: "start" | "middle" | "end"; i?: boolean; w?: number; children: ReactNode };
const T = ({ x, y, s, f = F, c, a = "start", i, w = 600, children }: TP) => (
  <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontStyle={i ? "italic" : undefined} fontWeight={i ? 400 : w} style={{ fontFamily: f }} letterSpacing={f === F ? -s * 0.03 : 0}>
    {children}
  </text>
);

const Pot = ({ x, y, k, c }: { x: number; y: number; k: number; c: string }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx="0" cy="102" rx="70" ry="10" fill="#000" opacity=".18" />
    <path d="M-20-70h40l-4 24c36 14 52 46 48 80-4 40-28 66-64 66s-60-26-64-66c-4-34 12-66 48-80Z" fill={c} />
    <path d="M-44 0c-10 20-10 46 4 66" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".35" />
  </g>
);

const desktop: Record<string, ReactNode> = {
  "ceramics-storefront": (
    <>
      <rect width="800" height="500" fill="#e7d9c3" />
      <rect x="430" width="370" height="500" fill="#b4532e" />
      <circle cx="615" cy="220" r="150" fill="#d98a5c" />
      <rect x="430" y="370" width="370" height="130" fill="#3b2a22" />
      <Pot x={615} y={275} k={1.35} c="#efe6d6" />
      <T x={40} y={46} s={22} c="#3b2a22">slow objects</T>
      <T x={290} y={44} s={12} f={M} c="#3b2a22">shop  firings  care</T>
      <T x={40} y={190} s={74} c="#3b2a22">Fired once,</T>
      <T x={40} y={265} s={84} f={S} i c="#b4532e">kept for good.</T>
      <T x={42} y={310} s={14} f="var(--font-sans)" c="#6b564a" w={500}>Small-batch stoneware · Firing No. 07</T>
      <rect x="40" y="340" width="156" height="46" rx="23" fill="#3b2a22" />
      <T x={118} y={368} s={13} f="var(--font-sans)" c="#e7d9c3" a="middle">View the firing</T>
      {[["#8fa08a", 40], ["#3b2a22", 163], ["#c98a62", 286]].map(([c, x]) => (
        <g key={x}>
          <rect x={+x} y="410" width="112" height="70" rx="8" fill="#f3eadb" />
          <Pot x={+x + 56} y={444} k={0.26} c={c as string} />
        </g>
      ))}
    </>
  ),
  "architecture-journal": (
    <>
      <rect width="800" height="500" fill="#ece8df" />
      <path d="M0 74H800M266 74V500M534 74V500" stroke="#1f2a2c" strokeOpacity=".2" />
      <T x={28} y={52} s={34} c="#1f2a2c">SECTION&amp;PLAN</T>
      <T x={772} y={48} s={11} f={M} c="#1f2a2c" a="end">ISSUE 04 — THRESHOLDS</T>
      <rect x="28" y="96" width="480" height="270" fill="#9aa7a4" />
      <path d="M28 366V220h90v-60l130-44 110 52v40h150v158Z" fill="#1f2a2c" />
      <path d="M150 366V258a38 38 0 0 1 76 0v108M262 366V258a38 38 0 0 1 76 0v108" fill="#ece8df" />
      <circle cx="440" cy="146" r="30" fill="#c7542f" />
      <T x={28} y={426} s={36} c="#1f2a2c">The door is a room.</T>
      <T x={28} y={462} s={15} f={S} i c="#c7542f">A long read on thresholds, shade and arrival</T>
      <rect x="550" y="96" width="222" height="150" fill="#c7542f" />
      <path d="M570 226h182M590 226v-90h60v50h82v40" stroke="#ece8df" fill="none" strokeWidth="3" />
      {[274, 292, 310, 328, 346, 364].map((y, i) => <rect key={y} x="550" y={y} width={i % 3 === 2 ? 140 : 222} height="6" fill="#1f2a2c" opacity=".35" />)}
      <T x={550} y={430} s={54} f={S} i c="#1f2a2c">plate 12</T>
    </>
  ),
  "observatory-experience": (
    <>
      <rect width="800" height="500" fill="#0d0f1f" />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(i * 137) % 800} cy={(i * 89) % 500} r={i % 9 === 0 ? 2 : 0.9} fill="#e9e4f5" opacity={0.3 + (i % 5) * 0.14} />)}
      <g fill="none" stroke="#5d6aa8" strokeWidth="1">
        {[90, 150, 215, 290].map((r) => <ellipse key={r} cx="560" cy="270" rx={r} ry={r * 0.42} transform="rotate(-18 560 270)" />)}
      </g>
      <circle cx="560" cy="270" r="54" fill="#ff6a3d" />
      <circle cx="560" cy="270" r="74" fill="#ff6a3d" opacity=".18" />
      <circle cx="420" cy="318" r="17" fill="#e9c58a" />
      <circle cx="708" cy="180" r="26" fill="#5d6aa8" />
      <path d="M420 318 380 400h-70" stroke="#e9c58a" fill="none" />
      <T x={310} y={420} s={11} f={M} c="#e9c58a">alt 34.2° · az 118°</T>
      <T x={40} y={46} s={13} f={M} c="#e9c58a">NIGHT ORBIT</T>
      <T x={40} y={180} s={72} c="#f3efe6">Scroll to</T>
      <T x={40} y={254} s={82} f={S} i c="#e9c58a">turn the sky.</T>
      <rect x="40" y="466" width="720" height="2" fill="#5d6aa8" />
      <rect x="40" y="464" width="260" height="6" fill="#ff6a3d" />
    </>
  ),
  "documentary-cut": (
    <>
      <rect width="800" height="500" fill="#14100f" />
      <rect y="52" width="800" height="396" fill="#d9b38c" />
      <circle cx="540" cy="220" r="86" fill="#f4dcc0" />
      <path d="M0 270h800v178H0Z" fill="#284b55" />
      <path d="M0 300c150-30 260 30 420 10s250-40 380-6v144H0Z" fill="#1c343c" />
      <path d="M330 310l60-4 70 6-22 20h-84Z" fill="#14100f" />
      <path d="M392 308V216l54 74Z" fill="#c65d3b" />
      <path d="M0 400q200-60 420 6t380-20v62H0Z" fill="#14100f" />
      <T x={46} y={180} s={104} f={S} i c="#14100f">Salt Roads</T>
      <T x={50} y={214} s={12} f={M} c="#14100f">A SIX-MINUTE TREATMENT</T>
      <T x={400} y={434} s={17} f="var(--font-sans)" c="#f4ead8" a="middle" w={500}>“The tide decides when we start.”</T>
      <T x={24} y={32} s={11} f={M} c="#d9b38c">● 00:02:14:08</T>
      <T x={776} y={32} s={11} f={M} c="#d9b38c" a="end">2.39 : 1 · GRADE v3</T>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={24 + i * 96} y="465" width={90 - (i % 3) * 14} height="20" rx="3" fill={["#c65d3b", "#284b55", "#d9b38c"][i % 3]} />)}
    </>
  ),
  "identity-in-motion": (
    <>
      <rect width="800" height="500" fill="#2a1621" />
      <rect x="0" y="0" width="400" height="250" fill="#ff5c2f" />
      <rect x="400" y="250" width="400" height="250" fill="#86bba8" />
      <rect x="400" y="0" width="200" height="250" fill="#f1e9dc" />
      <path d="M100 210V40a170 170 0 0 1 170 170Z" fill="#f1e9dc" />
      <path d="M270 210a85 85 0 0 0-85-85v85Z" fill="#2a1621" />
      <path d="M600 0a200 200 0 0 0 200 200V0Z" fill="#c9a46a" />
      <path d="M400 0a200 200 0 0 1 200 200H400Z" fill="#2a1621" />
      {[0, 1, 2, 3].map((i) => <path key={i} d="M460 460V320a140 140 0 0 1 140 140Z" fill="#2a1621" opacity={0.2 + i * 0.27} transform={`rotate(${i * 22 - 66} 600 390)`} />)}
      <T x={36} y={380} s={88} c="#f1e9dc">kinetic</T>
      <T x={40} y={450} s={72} f={S} i c="#ff5c2f">mark.</T>
      <T x={764} y={232} s={11} f={M} c="#2a1621" a="end">FOLD · SETTLE · 0.8s</T>
    </>
  ),
  "stay-booking": (
    <>
      <rect width="800" height="500" fill="#efe3cf" />
      <rect x="360" width="440" height="500" fill="#2f4a3d" />
      <path d="M420 440V190L580 80l160 110v250Z" fill="#efe3cf" />
      {[[450, 210], [550, 210], [650, 210], [450, 320], [650, 320]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y + 80}v-48a30 30 0 0 1 60 0v48Z`} fill={i === 1 || i === 3 ? "#d8794b" : "#1b1a17"} />
      ))}
      <path d="M545 440v-85a35 35 0 0 1 70 0v85Z" fill="#2f4a3d" />
      <circle cx="580" cy="152" r="20" fill="#d8794b" />
      <T x={36} y={48} s={20} c="#1b1a17">quiet stay</T>
      <T x={36} y={170} s={70} f={S} i c="#1b1a17">Choose a</T>
      <T x={36} y={240} s={70} f={S} i c="#2f4a3d">window.</T>
      <rect x="36" y="290" width="290" height="160" rx="16" fill="#fbf5ea" />
      <T x={56} y={322} s={11} f={M} c="#1b1a17">ARRIVE</T>
      <T x={56} y={350} s={22} c="#1b1a17">Fri 14</T>
      <T x={190} y={322} s={11} f={M} c="#1b1a17">LEAVE</T>
      <T x={190} y={350} s={22} c="#1b1a17">Sun 16</T>
      <path d="M56 368h250" stroke="#1b1a17" strokeOpacity=".2" />
      <rect x="56" y="388" width="250" height="44" rx="22" fill="#d8794b" />
      <T x={181} y={415} s={13} f="var(--font-sans)" c="#1b1a17" a="middle">See the garden room</T>
    </>
  ),
};

const mobileSpec: Record<string, [string, string, string, string, string]> = {
  // bg, ink, accent, headline, sub
  "ceramics-storefront": ["#e7d9c3", "#3b2a22", "#b4532e", "Fired once,", "kept for good."],
  "architecture-journal": ["#ece8df", "#1f2a2c", "#c7542f", "The door", "is a room."],
  "observatory-experience": ["#0d0f1f", "#f3efe6", "#ff6a3d", "Scroll to", "turn the sky."],
  "documentary-cut": ["#14100f", "#f4ead8", "#c65d3b", "Salt", "Roads"],
  "identity-in-motion": ["#2a1621", "#f1e9dc", "#ff5c2f", "kinetic", "mark."],
  "stay-booking": ["#efe3cf", "#1b1a17", "#2f4a3d", "Choose a", "window."],
};

export function MobileArt({ slug }: { slug: string }) {
  const [bg, ink, accent, a, b] = mobileSpec[slug];
  return (
    <svg viewBox="0 0 220 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mobile concept screen">
      <rect width="220" height="460" fill={bg} />
      <rect x="75" y="10" width="70" height="20" rx="10" fill="#000" />
      <circle cx="194" cy="50" r="7" fill={accent} />
      <rect x="18" y="46" width="64" height="8" rx="4" fill={ink} />
      {slug === "ceramics-storefront" && (<><rect x="14" y="74" width="192" height="220" rx="100" fill={accent} /><Pot x={110} y={176} k={0.92} c="#efe6d6" /></>)}
      {slug === "architecture-journal" && (<><rect x="14" y="74" width="192" height="220" fill="#9aa7a4" /><path d="M14 294V170l66-52 60 34v30h66v112Z" fill={ink} /><path d="M62 294v-60a22 22 0 0 1 44 0v60" fill={bg} /></>)}
      {slug === "observatory-experience" && (<><g stroke="#5d6aa8" fill="none"><circle cx="110" cy="184" r="60" /><circle cx="110" cy="184" r="96" /></g><circle cx="110" cy="184" r="34" fill={accent} /><circle cx="48" cy="140" r="10" fill="#e9c58a" /><circle cx="186" cy="240" r="14" fill="#5d6aa8" /></>)}
      {slug === "documentary-cut" && (<><rect x="0" y="74" width="220" height="220" fill="#d9b38c" /><circle cx="140" cy="150" r="42" fill="#f4dcc0" /><path d="M0 200h220v94H0Z" fill="#284b55" /><path d="M84 232V150l36 60Z" fill={accent} /><path d="M56 234h80l-14 14H70Z" fill="#14100f" /></>)}
      {slug === "identity-in-motion" && (<><rect x="0" y="74" width="220" height="220" fill={accent} /><path d="M42 260V100a160 160 0 0 1 160 160Z" fill={ink} /><path d="M202 260a80 80 0 0 0-80-80v80Z" fill={bg} /></>)}
      {slug === "stay-booking" && (<><rect x="14" y="74" width="192" height="220" rx="12" fill="#2f4a3d" /><path d="M42 294V164l68-52 68 52v130Z" fill="#efe3cf" />{[62, 128].map((x) => <path key={x} d={`M${x} 230v-30a15 15 0 0 1 30 0v30Z`} fill="#d8794b" />)}</>)}
      <T x={16} y={336} s={30} c={ink}>{a}</T>
      <T x={16} y={370} s={34} f={S} i c={accent === "#2f4a3d" ? "#2f4a3d" : accent}>{b}</T>
      <rect x="16" y="390" width="150" height="6" rx="3" fill={ink} opacity=".35" />
      <rect x="16" y="414" width="188" height="32" rx="16" fill={accent} />
    </svg>
  );
}

export function DesktopArt({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Desktop concept screen">
      {desktop[slug]}
    </svg>
  );
}

export function Mockup({ slug, phone = true }: { slug: string; phone?: boolean }) {
  return (
    <div className={`mock mock-${slug}`}>
      <div className="mock-window">
        <div className="mock-bar"><i /><i /><i /></div>
        <DesktopArt slug={slug} />
      </div>
      {phone && (
        <div className="mock-phone">
          <MobileArt slug={slug} />
        </div>
      )}
    </div>
  );
}

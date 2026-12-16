import React from 'react';

// Generated SVG artwork, one drawing per scene. Everything uses the theme's
// CSS variables, so each scene recolors automatically with its colorway.

const A = 'var(--accent)';
const I = 'var(--ink)';

const rng = (seed) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

const Flower = ({ x, y, r = 10, n = 8, o = 0.5, c = A }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    {Array.from({ length: n }, (_, i) => (
      <ellipse key={i} rx={r * 0.32} ry={r * 0.62} cy={-r * 0.55} fill={c} transform={`rotate(${(i * 360) / n})`} />
    ))}
    <circle r={r * 0.28} fill={I} opacity=".6" />
  </g>
);

const Leaf = ({ x, y, rot = 0, l = 18, o = 0.4 }) => (
  <ellipse cx={x} cy={y} rx={l * 0.28} ry={l} fill={A} opacity={o} transform={`rotate(${rot} ${x} ${y})`} />
);

const Paisley = ({ x, y, rot = 0, s = 1, o = 0.3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 C-16 -18 -14 -46 4 -60 C10 -50 18 -36 12 -20 C8 -8 4 -2 0 0Z" fill={A} opacity={o} />
    <circle cx="1" cy="-30" r="3" fill={I} opacity=".4" />
  </g>
);

const Stars = ({ n = 50, seed = 7, h = 800 }) => {
  const r = rng(seed);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = r() * 400, y = r() * h, s = 0.6 + r() * 1.8;
        return <circle key={i} className="tw" cx={x} cy={y} r={s} fill={A} style={{ animationDelay: `${r() * 3}s` }} />;
      })}
    </>
  );
};

const Full = ({ children }) => (
  <svg className="art-full" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">{children}</svg>
);
const Top = ({ h, children }) => <svg className="art-top" viewBox={`0 0 400 ${h}`}>{children}</svg>;
const Bottom = ({ h, children }) => <svg className="art-bottom" viewBox={`0 0 400 ${h}`}>{children}</svg>;

/* ---------------- Hindu ---------------- */

const Gopuram = ({ cx, s = 1 }) => (
  <g transform={`translate(${cx} 218) scale(${s}) translate(-200 -218)`}>
    <rect x="110" y="195" width="180" height="23" fill={A} opacity=".28" />
    {Array.from({ length: 7 }, (_, k) => {
      const w = 170 - k * 22, y = 195 - k * 24;
      return (
        <g key={k}>
          <polygon
            points={`${200 - w / 2},${y} ${200 + w / 2},${y} ${200 + (w - 18) / 2},${y - 24} ${200 - (w - 18) / 2},${y - 24}`}
            fill={A}
            opacity={0.2 + k * 0.02}
          />
          {[-1, 0, 1].map((j) => (
            <rect key={j} x={200 + (j * w) / 4 - 3} y={y - 17} width="6" height="11" rx="3" fill={I} opacity=".25" />
          ))}
        </g>
      );
    })}
    <ellipse cx="200" cy="18" rx="9" ry="6" fill={A} opacity=".5" />
    <rect x="199" y="4" width="2" height="8" fill={A} />
  </g>
);

function Temple() {
  const swags = [0, 1, 2, 3].flatMap((i) =>
    Array.from({ length: 9 }, (_, k) => {
      const t = (k + 1) / 10;
      return <Flower key={`${i}-${k}`} x={i * 100 + 100 * t} y={2 * t * (1 - t) * 70 + 4} r={7} n={10} o={0.6} />;
    })
  );
  return (
    <>
      <Full>
        {Array.from({ length: 40 }, (_, i) => (
          <g key={i}>
            <circle cx={8 + (i % 2) * 3} cy={i * 20 + 10} r="6" fill={i % 2 ? A : I} opacity=".3" />
            <circle cx={392 - (i % 2) * 3} cy={i * 20 + 10} r="6" fill={i % 2 ? A : I} opacity=".3" />
          </g>
        ))}
      </Full>
      <Top h={90}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${i * 100} 0 Q${i * 100 + 50} 70 ${i * 100 + 100} 0`} fill="none" stroke={A} strokeOpacity=".5" />
        ))}
        {swags}
      </Top>
      <Bottom h={220}>
        <Gopuram cx={60} s={0.5} />
        <Gopuram cx={340} s={0.5} />
        <Gopuram cx={200} s={1} />
      </Bottom>
    </>
  );
}

const Jharokha = ({ cx }) => (
  <g>
    <path d={`M${cx - 36} 220 V150 Q${cx - 36} 112 ${cx} 96 Q${cx + 36} 112 ${cx + 36} 150 V220Z`} fill={A} opacity=".16" stroke={A} strokeOpacity=".6" />
    <path d={`M${cx - 24} 220 V156 Q${cx - 24} 128 ${cx} 116 Q${cx + 24} 128 ${cx + 24} 156 V220Z`} fill={I} opacity=".12" />
    <path d={`M${cx - 16} 96 Q${cx} 52 ${cx + 16} 96Z`} fill={A} opacity=".35" />
    <line x1={cx} y1="52" x2={cx} y2="38" stroke={A} strokeWidth="2" />
    <circle cx={cx} cy="36" r="3" fill={A} />
  </g>
);

const Feather = ({ x, rot }) => (
  <g transform={`translate(${x} -4) rotate(${rot})`}>
    <line y2="70" stroke={A} strokeOpacity=".5" />
    <ellipse cy="82" rx="12" ry="20" fill={A} opacity=".3" />
    <ellipse cy="84" rx="7" ry="12" fill={I} opacity=".35" />
    <circle cy="86" r="3.5" fill={A} />
  </g>
);

function Haveli() {
  return (
    <>
      <Top h={150}>
        {[-25, -5, 15].map((r, i) => <Feather key={`l${i}`} x={22 + i * 14} rot={r} />)}
        {[25, 5, -15].map((r, i) => <Feather key={`r${i}`} x={378 - i * 14} rot={r} />)}
      </Top>
      <Bottom h={220}>
        {[70, 200, 330].map((cx) => <Jharokha key={cx} cx={cx} />)}
        <rect y="212" width="400" height="8" fill={A} opacity=".4" />
      </Bottom>
    </>
  );
}

const Band = () => (
  <>
    <line x1="0" x2="400" y1="4" y2="4" stroke={A} strokeOpacity=".5" />
    <line x1="0" x2="400" y1="66" y2="66" stroke={A} strokeOpacity=".5" />
    {Array.from({ length: 10 }, (_, i) => {
      const cx = i * 40 + 20;
      return (
        <g key={i}>
          <polygon points={`${cx},9 ${cx + 18},35 ${cx},61 ${cx - 18},35`} fill={i % 2 ? A : I} opacity=".3" />
          <polygon points={`${cx},22 ${cx + 8},35 ${cx},48 ${cx - 8},35`} fill={A} opacity=".6" />
        </g>
      );
    })}
  </>
);

function Phulkari() {
  return (
    <>
      <Top h={70}><Band /></Top>
      <Bottom h={70}><Band /></Bottom>
      <Full>
        {Array.from({ length: 18 }, (_, i) => (
          <g key={i}>
            <rect x="6" y={90 + i * 38} width="7" height="7" fill={A} opacity=".35" transform={`rotate(45 9.5 ${93.5 + i * 38})`} />
            <rect x="387" y={90 + i * 38} width="7" height="7" fill={A} opacity=".35" transform={`rotate(45 390.5 ${93.5 + i * 38})`} />
          </g>
        ))}
      </Full>
    </>
  );
}

/* ---------------- Muslim ---------------- */

function Mughal() {
  return (
    <>
      <Full>
        <path d="M30 800 V330 C30 190 120 100 200 40 C280 100 370 190 370 330 V800" fill="none" stroke={A} strokeWidth="2" opacity=".7" />
        <path d="M46 800 V335 C46 205 130 120 200 62 C270 120 354 205 354 335 V800" fill="none" stroke={A} strokeWidth="1" opacity=".5" />
        <circle cx="200" cy="24" r="12" fill={A} />
        <circle cx="205" cy="21" r="10" fill="var(--bg)" />
        <polygon points="214,14 216,19 221,19 217,22 219,27 214,24 209,27 211,22 207,19 212,19" fill={A} />
        {Array.from({ length: 8 }, (_, i) => <Paisley key={i} x={25 + i * 50} y={792} rot={i % 2 ? 8 : -8} s={0.8} o={0.28} />)}
        {Array.from({ length: 6 }, (_, i) => <Flower key={i} x={12} y={420 + i * 60} r={8} n={6} o={0.4} />)}
        {Array.from({ length: 6 }, (_, i) => <Flower key={i} x={388} y={420 + i * 60} r={8} n={6} o={0.4} />)}
      </Full>
    </>
  );
}

const Fanous = ({ x, len, delay }) => (
  <g transform={`translate(${x} 0)`}>
    <g className="swing" style={{ animationDelay: `${delay}s` }}>
      <line y2={len} stroke={A} strokeOpacity=".6" />
      <g transform={`translate(0 ${len})`}>
        <path d="M-4 0 L4 0 L10 8 L-10 8Z" fill={A} opacity=".6" />
        <path d="M-10 8 L10 8 L16 30 L9 54 L-9 54 L-16 30Z" fill={A} opacity=".35" stroke={A} strokeOpacity=".7" />
        <path d="M-9 54 L9 54 L0 64Z" fill={A} opacity=".6" />
        <circle cy="30" r="7" fill="#fff" opacity=".7" />
      </g>
    </g>
  </g>
);

function Lantern() {
  return (
    <Full>
      <Stars n={55} seed={11} />
      <circle cx="320" cy="150" r="30" fill={A} opacity=".9" />
      <circle cx="334" cy="142" r="26" fill="var(--bg)" />
      <Fanous x={40} len={50} delay={0} />
      <Fanous x={120} len={110} delay={0.6} />
      <Fanous x={210} len={40} delay={1.2} />
      <Fanous x={290} len={70} delay={0.3} />
      <Fanous x={365} len={20} delay={0.9} />
    </Full>
  );
}

/* ---------------- Christian ---------------- */

const Lily = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line y2="70" stroke={A} strokeWidth="2" opacity=".6" />
    <Leaf x={-10} y={50} rot={-50} l={18} o={0.45} />
    <Leaf x={10} y={55} rot={50} l={18} o={0.45} />
    {[-70, -35, 0, 35, 70].map((r) => (
      <ellipse key={r} cy="-16" rx="6" ry="22" fill="#fff" opacity=".85" stroke={A} strokeOpacity=".7" transform={`rotate(${r})`} />
    ))}
    <circle r="3" fill={A} />
  </g>
);

function Church() {
  return (
    <>
      <Top h={230}>
        <g transform="translate(200 105)">
          <circle r="86" fill={A} opacity=".08" stroke={A} strokeOpacity=".6" strokeWidth="2" />
          <circle r="72" fill="none" stroke={A} strokeOpacity=".4" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <line y1="14" y2="72" stroke={A} strokeOpacity=".35" />
              <ellipse cy="-46" rx="9" ry="22" fill={A} opacity=".18" stroke={A} strokeOpacity=".4" />
            </g>
          ))}
          <circle r="14" fill={A} opacity=".35" />
        </g>
      </Top>
      <Full>
        {[24, 376].map((x) => (
          <g key={x}>
            <path d={`M${x - 14} 620 V440 Q${x - 14} 400 ${x} 380 Q${x + 14} 400 ${x + 14} 440 V620Z`} fill={A} opacity=".12" stroke={A} strokeOpacity=".45" />
            <line x1={x} y1="390" x2={x} y2="620" stroke={A} strokeOpacity=".35" />
            <line x1={x - 14} y1="470" x2={x + 14} y2="470" stroke={A} strokeOpacity=".35" />
          </g>
        ))}
      </Full>
      <Bottom h={200}>
        <Lily x={36} y={120} s={1.1} />
        <Lily x={84} y={140} s={0.8} />
        <Lily x={364} y={120} s={1.1} />
        <Lily x={316} y={140} s={0.8} />
      </Bottom>
    </>
  );
}

const Bouquet = () => (
  <>
    <Leaf x={70} y={110} rot={30} l={34} o={0.4} />
    <Leaf x={110} y={60} rot={70} l={30} o={0.4} />
    <Leaf x={40} y={120} rot={-10} l={26} o={0.4} />
    <Flower x={45} y={45} r={26} n={9} o={0.55} />
    <Flower x={100} y={28} r={17} n={8} o={0.5} />
    <Flower x={28} y={100} r={17} n={8} o={0.5} />
    <Flower x={82} y={82} r={13} n={7} o={0.55} />
    <circle cx="130" cy="50" r="4" fill={A} opacity=".5" />
    <circle cx="50" cy="140" r="4" fill={A} opacity=".5" />
  </>
);

function Garden() {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((c) => (
        <svg key={c} className={`art-corner ${c}`} viewBox="0 0 180 180"><Bouquet /></svg>
      ))}
    </>
  );
}

/* ---------------- Rituals ---------------- */

const vinePath = (() => {
  let d = 'M28 -10';
  for (let i = 1; i <= 9; i++) d += ` Q${i % 2 ? 72 : -14} ${i * 90 - 45} 28 ${i * 90}`;
  return d;
})();

const Vine = () => (
  <g>
    <path d={vinePath} fill="none" stroke={A} strokeWidth="1.6" opacity=".6" />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <Leaf x={i % 2 ? 50 : 6} y={i * 90 + 40} rot={i % 2 ? 60 : -60} l={16} o={0.5} />
        <circle cx="28" cy={i * 90 + 90} r="3.5" fill={A} opacity=".6" />
        {i % 3 === 0 && <Paisley x={i % 2 ? 56 : 0} y={i * 90 + 70} rot={i % 2 ? 40 : -40} s={0.5} o={0.35} />}
      </g>
    ))}
  </g>
);

const PaisleyRow = () => (
  <>
    {Array.from({ length: 8 }, (_, i) => <Paisley key={i} x={25 + i * 50} y={60} rot={i % 2 ? 12 : -12} s={0.8} o={0.3} />)}
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={10 + i * 20} cy="68" r="2" fill={A} opacity=".5" />)}
  </>
);

function Mehendi() {
  return (
    <>
      <Full>
        <Vine />
        <g transform="translate(400 0) scale(-1 1)"><Vine /></g>
      </Full>
      <Top h={80}><PaisleyRow /></Top>
      <Bottom h={80}><g transform="translate(0 80) scale(1 -1)"><PaisleyRow /></g></Bottom>
    </>
  );
}

const Strand = ({ x, n, delay }) => (
  <g className="sway" style={{ animationDelay: `${delay}s` }}>
    <line x1={x} x2={x} y1="0" y2={n * 18} stroke={A} strokeOpacity=".5" />
    {Array.from({ length: n }, (_, i) => <Flower key={i} x={x} y={i * 18 + 10} r={9} n={12} o={0.7} />)}
  </g>
);

function Haldi() {
  return (
    <>
      <Top h={130}>
        <g transform="translate(200 -6)">
          <circle r="44" fill={A} opacity=".35" />
          <circle r="30" fill={A} opacity=".45" />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} y1="54" y2={i % 2 ? 78 : 92} stroke={A} strokeWidth="2.5" strokeLinecap="round" opacity=".5" transform={`rotate(${i * 15})`} />
          ))}
        </g>
      </Top>
      <Full>
        <Strand x={14} n={20} delay={0} />
        <Strand x={40} n={13} delay={0.5} />
        <Strand x={386} n={20} delay={0.3} />
        <Strand x={360} n={13} delay={0.8} />
        <Flower x={50} y={770} r={20} n={12} o={0.6} />
        <Flower x={90} y={785} r={14} n={12} o={0.6} />
        <Flower x={350} y={770} r={20} n={12} o={0.6} />
        <Flower x={310} y={785} r={14} n={12} o={0.6} />
      </Full>
    </>
  );
}

const Lights = ({ offset = 0, y0 = 20, sag = 50, id }) => {
  const segs = [0, 1, 2, 3];
  return (
    <g>
      {segs.map((i) => {
        const x0 = i * 100 - offset;
        return <path key={i} d={`M${x0} ${y0} Q${x0 + 50} ${y0 + sag * 2} ${x0 + 100} ${y0}`} fill="none" stroke={I} strokeOpacity=".35" />;
      })}
      {segs.flatMap((i) =>
        Array.from({ length: 4 }, (_, k) => {
          const t = (k + 1) / 5;
          const x = i * 100 - offset + 100 * t;
          const y = y0 + 2 * t * (1 - t) * sag * 2;
          return <circle key={`${i}-${k}`} className="bulb" cx={x} cy={y + 5} r="4" fill={A} style={{ animationDelay: `${((i * 4 + k + id) % 5) * 0.4}s` }} />;
        })
      )}
    </g>
  );
};

function Sangeet() {
  const r = rng(5);
  return (
    <>
      <Top h={120}>
        <Lights id={0} y0={6} sag={26} />
        <Lights id={2} y0={40} sag={26} offset={50} />
      </Top>
      <Full>
        {Array.from({ length: 16 }, (_, i) => {
          const x = r() * 380 + 10, y = 140 + r() * 640, s = 4 + r() * 7;
          return (
            <path key={i} className="tw" d={`M${x} ${y - s} L${x + s / 4} ${y - s / 4} L${x + s} ${y} L${x + s / 4} ${y + s / 4} L${x} ${y + s} L${x - s / 4} ${y + s / 4} L${x - s} ${y} L${x - s / 4} ${y - s / 4}Z`} fill={A} style={{ animationDelay: `${r() * 3}s` }} />
          );
        })}
        {[[40, 300], [350, 420], [60, 600], [340, 700]].map(([x, y], i) => (
          <text key={i} x={x} y={y} fontSize="30" fill={A} opacity=".25">{i % 2 ? '♫' : '♪'}</text>
        ))}
      </Full>
    </>
  );
}

/* ---------------- Regional additions ---------------- */

function Palace() {
  const Tower = ({ cx }) => (
    <g>
      <rect x={cx - 20} y="112" width="40" height="62" fill={A} opacity=".26" />
      <path d={`M${cx - 24} 112 Q${cx} 58 ${cx + 24} 112Z`} fill={A} opacity=".4" />
      <line x1={cx} y1="62" x2={cx} y2="48" stroke={A} strokeWidth="2" />
      <circle cx={cx} cy="46" r="3" fill={A} />
    </g>
  );
  return (
    <>
      <Top h={70}>
        <line x1="0" x2="400" y1="4" y2="4" stroke={A} strokeOpacity=".5" />
        {Array.from({ length: 14 }, (_, i) => <Leaf key={i} x={i * 29 + 14} y={20} rot={180} l={15} o={0.55} />)}
      </Top>
      <Bottom h={230}>
        <rect x="30" y="172" width="340" height="58" fill={A} opacity=".22" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${60 + i * 44} 230 V204 Q${60 + i * 44 + 14} 184 ${60 + i * 44 + 28} 204 V230Z`} fill={I} opacity=".25" />
        ))}
        <Tower cx={70} />
        <Tower cx={330} />
        <rect x="158" y="100" width="84" height="74" fill={A} opacity=".3" />
        <path d="M148 100 Q200 14 252 100Z" fill={A} opacity=".45" />
        <line x1="200" y1="22" x2="200" y2="8" stroke={A} strokeWidth="2" />
        <circle cx="200" cy="6" r="3.5" fill={A} />
      </Bottom>
    </>
  );
}

const Lamp = ({ x, s = 1 }) => (
  <g transform={`translate(${x} 190) scale(${s}) translate(0 -190)`} fill={A}>
    <ellipse cy="178" rx="46" ry="10" opacity=".4" />
    <rect x="-6" y="112" width="12" height="66" opacity=".4" />
    {[0, 1, 2].map((k) => <ellipse key={k} cy={122 - k * 22} rx={42 - k * 8} ry="7" opacity=".45" />)}
    <path className="flame" d="M0 36 C-9 52 -9 62 0 68 C9 62 9 52 0 36Z" opacity=".9" />
  </g>
);

function Kasavu() {
  return (
    <>
      <Full>
        {[[14, 3], [27, 1], [373, 1], [386, 3]].map(([x, w]) => (
          <line key={x} x1={x} x2={x} y1="0" y2="800" stroke={A} strokeWidth={w} opacity=".7" />
        ))}
        {Array.from({ length: 40 }, (_, i) => (
          <g key={i}>
            <polygon points={`20.5,${i * 20 + 4} 25,${i * 20 + 10} 20.5,${i * 20 + 16} 16,${i * 20 + 10}`} fill={A} opacity=".45" />
            <polygon points={`379.5,${i * 20 + 4} 384,${i * 20 + 10} 379.5,${i * 20 + 16} 375,${i * 20 + 10}`} fill={A} opacity=".45" />
          </g>
        ))}
      </Full>
      <Top h={44}>
        <line x1="0" x2="400" y1="10" y2="10" stroke={A} strokeWidth="3" opacity=".7" />
        <line x1="0" x2="400" y1="18" y2="18" stroke={A} opacity=".7" />
        {Array.from({ length: 20 }, (_, i) => <polygon key={i} points={`${i * 20 + 10},22 ${i * 20 + 16},28 ${i * 20 + 10},34 ${i * 20 + 4},28`} fill={A} opacity=".45" />)}
      </Top>
      <Bottom h={190}>
        <Lamp x={200} />
        <Lamp x={70} s={0.6} />
        <Lamp x={330} s={0.6} />
      </Bottom>
    </>
  );
}

const Scallops = ({ flip }) => (
  <g transform={flip ? 'translate(0 70) scale(1 -1)' : undefined}>
    <line x1="0" x2="400" y1="4" y2="4" stroke={A} strokeOpacity=".6" />
    {Array.from({ length: 20 }, (_, i) => (
      <g key={i}>
        <path d={`M${i * 20} 10 A10 10 0 0 0 ${i * 20 + 20} 10`} fill="none" stroke={A} strokeWidth="1.4" opacity=".7" />
        <path d={`M${i * 20 + 3} 10 A7 7 0 0 0 ${i * 20 + 17} 10`} fill="none" stroke={A} opacity=".5" />
        <circle cx={i * 20 + 10} cy="30" r="2.4" fill={A} opacity=".6" />
        <circle cx={i * 20} cy="22" r="1.6" fill={A} opacity=".5" />
      </g>
    ))}
  </g>
);

function Alpona() {
  return (
    <>
      <Top h={70}><Scallops /></Top>
      <Bottom h={210}>
        <g transform="translate(200 120)">
          <circle r="62" fill="none" stroke={A} strokeWidth="1.5" opacity=".7" />
          <circle r="46" fill="none" stroke={A} opacity=".5" />
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cy="-32" rx="8" ry="16" fill="none" stroke={A} strokeWidth="1.4" opacity=".7" transform={`rotate(${i * 30})`} />
          ))}
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cy="-72" r="2.4" fill={A} opacity=".6" transform={`rotate(${i * 15})`} />
          ))}
          <circle r="10" fill={A} opacity=".5" />
        </g>
        <g transform="translate(0 140)"><Scallops flip /></g>
      </Bottom>
      <Full>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i}>
            <circle cx="10" cy={120 + i * 52} r="3" fill={A} opacity=".5" />
            <circle cx="390" cy={120 + i * 52} r="3" fill={A} opacity=".5" />
          </g>
        ))}
      </Full>
    </>
  );
}

const PaithaniBand = ({ flip }) => (
  <g transform={flip ? 'translate(0 90) scale(1 -1)' : undefined}>
    <line x1="0" x2="400" y1="6" y2="6" stroke={A} strokeWidth="2" opacity=".7" />
    <line x1="0" x2="400" y1="12" y2="12" stroke={A} opacity=".6" />
    {Array.from({ length: 8 }, (_, i) => <Paisley key={`p${i}`} x={25 + i * 50} y={82} rot={180 + (i % 2 ? 8 : -8)} s={0.9} o={0.35} />)}
    {Array.from({ length: 8 }, (_, i) => <Flower key={`f${i}`} x={50 + i * 50} y={40} r={9} n={8} o={0.5} />)}
  </g>
);

function Paithani() {
  return (
    <>
      <Top h={90}><PaithaniBand /></Top>
      <Bottom h={90}><PaithaniBand flip /></Bottom>
      <Full>
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <Flower x={14} y={140 + i * 54} r={9} n={8} o={0.45} />
            <Flower x={386} y={140 + i * 54} r={9} n={8} o={0.45} />
          </g>
        ))}
      </Full>
    </>
  );
}

function Garba() {
  return (
    <>
      <Full>
        <g className="spin">
          <g transform="translate(200 400)" fill="none" stroke={A}>
            {[60, 100, 140, 180, 220].map((r, i) => <circle key={r} r={r} strokeOpacity={0.5 - i * 0.06} strokeWidth="1.4" />)}
            {Array.from({ length: 16 }, (_, i) => (
              <ellipse key={i} cy="-120" rx="16" ry="40" strokeOpacity=".4" transform={`rotate(${i * 22.5})`} />
            ))}
            {Array.from({ length: 32 }, (_, i) => (
              <circle key={i} cy="-200" r="4" fill={A} fillOpacity=".5" stroke="none" transform={`rotate(${i * 11.25})`} />
            ))}
          </g>
        </g>
        {[[34, 36], [366, 36]].map(([x, y]) => (
          <g key={x}>
            {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={x + ((k % 3) - 1) * 14} cy={y + (Math.floor(k / 3) - 1) * 14} r="3.4" fill={A} opacity=".55" />)}
          </g>
        ))}
      </Full>
      <Bottom h={170}>
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(200 150) rotate(${d * 38})`}>
            <rect x="-4" y="-130" width="8" height="140" rx="4" fill={A} opacity=".5" />
            {[-100, -76, -52, -28].map((y) => <rect key={y} x="-4" y={y} width="8" height="6" fill={I} opacity=".4" />)}
          </g>
        ))}
      </Bottom>
    </>
  );
}

/* ---------------- Modern ---------------- */

function Modern() {
  return (
    <Full>
      <circle cx="340" cy="110" r="150" fill="none" stroke={A} strokeWidth="1.2" opacity=".5" />
      <circle cx="340" cy="110" r="110" fill={A} opacity=".08" />
      <circle cx="60" cy="700" r="130" fill="none" stroke={A} strokeWidth="1.2" opacity=".5" />
      <circle cx="60" cy="700" r="80" fill={A} opacity=".1" />
      {Array.from({ length: 25 }, (_, i) => (
        <circle key={i} cx={24 + (i % 5) * 16} cy={40 + Math.floor(i / 5) * 16} r="2" fill={A} opacity=".45" />
      ))}
      <path d="M330 800 C320 740 350 700 330 640 C316 600 340 570 335 530" fill="none" stroke={A} strokeWidth="1.6" opacity=".6" />
      {[[326, 770, -40], [338, 730, 40], [324, 690, -40], [336, 650, 40], [326, 610, -40], [338, 570, 40]].map(([x, y, r], i) => (
        <Leaf key={i} x={x + (r > 0 ? 12 : -12)} y={y} rot={r} l={16} o={0.45} />
      ))}
    </Full>
  );
}

function Fairytale() {
  const Tower = ({ x, w, h, roof }) => (
    <g>
      <rect x={x - w / 2} y={230 - h} width={w} height={h} fill={A} opacity=".3" />
      <polygon points={`${x - w / 2 - 6},${230 - h} ${x + w / 2 + 6},${230 - h} ${x},${230 - h - roof}`} fill={A} opacity=".5" />
      <line x1={x} y1={230 - h - roof} x2={x} y2={230 - h - roof - 14} stroke={A} />
      <polygon points={`${x},${230 - h - roof - 14} ${x + 12},${230 - h - roof - 9} ${x},${230 - h - roof - 4}`} fill={A} />
      <path d={`M${x - 5} ${230 - h + 30} v-12 a5 5 0 0 1 10 0 v12Z`} fill={I} opacity=".35" />
    </g>
  );
  return (
    <>
      <Full>
        <Stars n={60} seed={21} />
        <circle cx="60" cy="90" r="22" fill={A} opacity=".9" />
        <circle cx="70" cy="84" r="19" fill="var(--bg)" />
      </Full>
      <Bottom h={230}>
        <Tower x={70} w={34} h={110} roof={50} />
        <Tower x={330} w={34} h={120} roof={54} />
        <Tower x={140} w={38} h={150} roof={64} />
        <Tower x={260} w={38} h={140} roof={60} />
        <rect x="150" y="120" width="100" height="110" fill={A} opacity=".28" />
        <Tower x={200} w={60} h={190} roof={80} />
        <path d="M0 230 Q100 190 200 215 T400 205 V230Z" fill={A} opacity=".35" />
      </Bottom>
    </>
  );
}

function Cinematic() {
  return (
    <>
      <Full>
        <polygon points="110,0 170,0 340,800 20,800" fill={A} opacity=".07" />
        <polygon points="300,0 340,0 400,800 160,800" fill={A} opacity=".05" />
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(378 0)' : undefined}>
            <rect width="22" height="800" fill={A} opacity=".14" />
            {Array.from({ length: 40 }, (_, i) => <rect key={i} x="6" y={i * 20 + 5} width="10" height="10" rx="2" fill="var(--bg2)" />)}
          </g>
        ))}
        <rect width="400" height="44" fill="#000" opacity=".55" />
        <rect y="756" width="400" height="44" fill="#000" opacity=".55" />
      </Full>
    </>
  );
}

const SCENES = {
  modern: Modern, fairytale: Fairytale, cinematic: Cinematic,
  temple: Temple, haveli: Haveli, phulkari: Phulkari,
  mughal: Mughal, lantern: Lantern,
  church: Church, garden: Garden,
  mehendi: Mehendi, haldi: Haldi, sangeet: Sangeet,
  palace: Palace, kasavu: Kasavu, alpona: Alpona, paithani: Paithani, garba: Garba,
};

export default function Backdrop({ art }) {
  const Scene = SCENES[art];
  return <div className={`backdrop art-${art}`} aria-hidden="true">{Scene && <Scene />}</div>;
}

import React from 'react';

const WIDE = '(min-width: 700px) and (min-aspect-ratio: 5/4)';

// Opening screen built from a full-screen envelope picture with a blank seal circle.
// Tapping the seal splits the picture along the seal line: the upper part slides up,
// the lower part slides down, and the first page is revealed behind it.
// Percentages are relative to the picture, so the seal stays aligned on any screen.
// Landscape screens use the wide picture (`wide.envelope` + `sealWide`) when available.
export default function ImageEnvelope({ invite, theme, onStart, onDone }) {
  const [opening, setOpening] = React.useState(false);
  const art = theme.images;
  const hasWide = !!(art.wide?.envelope && art.sealWide);
  const [isWide, setIsWide] = React.useState(() => hasWide && window.matchMedia(WIDE).matches);

  React.useEffect(() => {
    if (!hasWide) return;
    const mq = window.matchMedia(WIDE);
    const on = () => setIsWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [hasWide]);

  const seal = isWide ? art.sealWide : art.seal;
  const src = isWide ? art.wide.envelope : art.pages.envelope;
  const tapDy = seal.tapDy ?? seal.d * 0.95;

  const click = () => {
    if (opening) return;
    setOpening(true);
    onStart?.();
    setTimeout(onDone, 1400);
  };

  const img = <img src={src} alt="" draggable="false" />;

  return (
    <section className={`env-image ${opening ? 'opening' : ''} ${isWide ? 'wide' : ''}`}>
      <div className="env-blur" style={{ backgroundImage: `url(${src})` }} />
      <div className="env-col">
        <div className="env-wrap" style={{ '--ratio': seal.ratio }}>
          <div className="env-half top" style={{ clipPath: `inset(0 0 ${100 - seal.y}% 0)` }}>{img}</div>
          <div className="env-half bottom" style={{ clipPath: `inset(${seal.y}% 0 0 0)` }}>
            {img}
            <p className="env-tap" style={{ top: `${seal.y + tapDy}%` }}>Tap the seal to open</p>
            <p className="env-tagline" style={{ top: `${seal.y + tapDy + (isWide ? 4.5 : 8)}%` }}>{invite.tagline}</p>
          </div>
          <button
            className="env-seal"
            onClick={click}
            aria-label="Open invitation"
            style={{ left: `${seal.x}%`, top: `${seal.y}%`, width: `${seal.d}%` }}
          >
            <span>{invite.couple.first[0]}&amp;{invite.couple.second[0]}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

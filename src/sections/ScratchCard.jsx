import React, { useEffect, useRef, useState } from 'react';

export default function ScratchCard({ invite }) {
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#b8862b';
    const g = ctx.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, accent);
    g.addColorStop(0.5, '#f5e3a6');
    g.addColorStop(1, accent);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);

    let drawing = false;
    const pos = (e) => {
      const r = c.getBoundingClientRect();
      const p = e.touches ? e.touches[0] : e;
      return [((p.clientX - r.left) / r.width) * c.width, ((p.clientY - r.top) / r.height) * c.height];
    };
    const scratch = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const [x, y] = pos(e);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    };
    const check = () => {
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let clear = 0;
      for (let i = 3; i < d.length; i += 4 * 20) if (d[i] === 0) clear++;
      if (clear / (d.length / 80) > 0.45) setRevealed(true);
    };
    const down = (e) => { drawing = true; scratch(e); };
    const up = () => { drawing = false; check(); };

    c.addEventListener('mousedown', down);
    c.addEventListener('mousemove', scratch);
    window.addEventListener('mouseup', up);
    c.addEventListener('touchstart', down, { passive: false });
    c.addEventListener('touchmove', scratch, { passive: false });
    c.addEventListener('touchend', up);
    return () => {
      c.removeEventListener('mousedown', down);
      c.removeEventListener('mousemove', scratch);
      window.removeEventListener('mouseup', up);
      c.removeEventListener('touchstart', down);
      c.removeEventListener('touchmove', scratch);
      c.removeEventListener('touchend', up);
    };
  }, []);

  return (
    <section className="section">
      <h2>A Little Surprise for You</h2>
      <p className="muted">Scratch the golden card to reveal our special day</p>
      <div className="scratch">
        <div className="scratch-under">
          <p className="caps small">Our wedding day</p>
          <p className="date">{invite.dateLabel}</p>
          <p className="muted">{invite.dayLabel}</p>
        </div>
        <canvas ref={canvasRef} width={320} height={170} className={revealed ? 'gone' : ''} />
      </div>
    </section>
  );
}

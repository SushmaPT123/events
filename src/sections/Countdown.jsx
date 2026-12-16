import React, { useEffect, useState } from 'react';
import { timeLeft, downloadIcs } from '../utils.js';

export default function Countdown({ invite }) {
  const [t, setT] = useState(() => timeLeft(invite.weddingDate));
  useEffect(() => {
    const id = setInterval(() => setT(timeLeft(invite.weddingDate)), 1000);
    return () => clearInterval(id);
  }, [invite.weddingDate]);

  return (
    <section className="section">
      <p className="caps small">Counting down to forever</p>
      <div className="countdown">
        {Object.entries(t).map(([k, v]) => (
          <div key={k}>
            <b>{String(v).padStart(2, '0')}</b>
            <span>{k}</span>
          </div>
        ))}
      </div>
      <p className="script">“{invite.quote}”</p>
      <button className="btn" onClick={() => downloadIcs(invite)}>Add to Calendar</button>
    </section>
  );
}

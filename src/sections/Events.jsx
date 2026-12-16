import React from 'react';

export default function Events({ invite, scene }) {
  return (
    <section className="section">
      <h2>Our Ceremonies</h2>
      <div className="cards">
        {invite.events.map((e) => (
          <article key={e.name} className={`card card-${scene.card}`}>
            <h3>{e.name}</h3>
            <p className="caps small">{e.date}</p>
            <p>{e.time}</p>
            <p className="muted">{e.place}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

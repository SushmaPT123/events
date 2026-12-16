import React from 'react';

export default function Blessings({ invite }) {
  const { parents } = invite;
  return (
    <section className="section">
      <p className="caps small">{parents.heading}</p>
      {parents.families.map((f) => (
        <p key={f} className="family">{f}</p>
      ))}
      <p className="muted">{parents.note}</p>
    </section>
  );
}

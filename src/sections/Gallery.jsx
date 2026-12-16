import React from 'react';

export default function Gallery({ invite }) {
  if (!invite.gallery?.length) return null;
  return (
    <section className="section">
      <h2>Little pieces of forever</h2>
      <p className="muted">Swipe through our favorite memories</p>
      <div className="carousel">
        {invite.gallery.map((src, i) => (
          <img key={src} src={src} alt={`Memory ${i + 1}`} loading="lazy" />
        ))}
      </div>
    </section>
  );
}

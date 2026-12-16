import React from 'react';

export default function Venue({ invite }) {
  const { venue } = invite;
  return (
    <section className="section">
      <h2>Celebration Venue</h2>
      <p className="family">{venue.name}</p>
      <p className="muted">{venue.address}</p>
      <a className="btn" href={venue.mapsUrl} target="_blank" rel="noreferrer">Tap for Directions</a>
    </section>
  );
}

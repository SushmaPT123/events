import React from 'react';

// Opening animations: seal | flap | curtain | fade
export default function Envelope({ invite, scene, onOpen }) {
  const [opening, setOpening] = React.useState(false);
  const v = scene.envelope;

  const click = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, v === 'curtain' ? 1100 : 900);
  };

  return (
    <section className={`envelope env-${v} ${opening ? 'opening' : ''}`}>
      {v === 'curtain' && (
        <>
          <div className="curtain cl" />
          <div className="curtain cr" />
        </>
      )}
      <div className="env-card">
        {v === 'flap' && <div className="flap" />}
        <p className="occasion caps small">{scene.title}</p>
        <p className="script">{invite.tagline}</p>
        {v === 'curtain' || v === 'fade' ? (
          <>
            <button className="btn" onClick={click}>Open Invitation</button>
          </>
        ) : (
          <>
            <button className="seal" onClick={click} aria-label="Open invitation">
              <span>{invite.couple.first[0]}&amp;{invite.couple.second[0]}</span>
            </button>
            <p className="tap">Tap the seal to open</p>
          </>
        )}
      </div>
    </section>
  );
}

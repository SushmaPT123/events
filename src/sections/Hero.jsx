import React from 'react';

// Layouts: center | arch | frame | ribbon (see styles.css)
export default function Hero({ invite, scene, theme }) {
  const bg = theme.images.hero;
  return (
    <section
      className={`section hero hero-${scene.hero}`}
      style={bg ? { backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      <div className="hero-inner">
        <h1 className="caps">{scene.title}</h1>
        <p className="ornament-line" />
        <p>{scene.intro}</p>
        <div className="names">
          <p className="script big">{invite.couple.first}</p>
          <p className="script amp">&amp;</p>
          <p className="script big">{invite.couple.second}</p>
        </div>
        <p className="scroll-hint">Scroll to explore ⌄</p>
      </div>
    </section>
  );
}

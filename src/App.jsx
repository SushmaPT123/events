import React, { useEffect, useRef, useState } from 'react';
import invite from './data/invite.json';
import { applyTheme, getTheme, themes, defaultThemeId } from './themes.js';
import Backdrop from './art/Backdrop.jsx';
import Particles from './sections/Particles.jsx';
import Envelope from './sections/Envelope.jsx';
import ImageEnvelope from './sections/ImageEnvelope.jsx';
import Page from './sections/Page.jsx';
import Hero from './sections/Hero.jsx';
import Blessings from './sections/Blessings.jsx';
import ScratchCard from './sections/ScratchCard.jsx';
import Countdown from './sections/Countdown.jsx';
import Events from './sections/Events.jsx';
import Gallery from './sections/Gallery.jsx';
import Venue from './sections/Venue.jsx';
import Rsvp from './sections/Rsvp.jsx';
import MusicButton from './sections/MusicButton.jsx';
import ThemePicker from './sections/ThemePicker.jsx';

function initialThemeId() {
  const q = new URLSearchParams(window.location.search).get('theme');
  return q || localStorage.getItem('theme') || defaultThemeId;
}

export default function App() {
  const [themeId, setThemeId] = useState(initialThemeId);
  const [opened, setOpened] = useState(false);
  const theme = getTheme(themeId);
  const { scene } = theme;
  const hasPages = !!theme.images.pages; // full-screen image pages instead of the SVG backdrop

  // Apply tokens synchronously so children read the right colors on first paint.
  applyTheme(theme);
  useEffect(() => {
    localStorage.setItem('theme', theme.id);
    const url = new URL(window.location.href);
    url.searchParams.set('theme', theme.id);
    window.history.replaceState({}, '', url);
  }, [theme]);

  const audioRef = useRef(null);
  const [covered, setCovered] = useState(true); // image envelope still on top of the page
  const handleOpen = () => {
    setOpened(true);
    audioRef.current?.play().catch(() => {});
  };
  // Image envelope: the invitation is rendered behind it as soon as the seal is tapped,
  // then the envelope halves slide away and it is removed.
  const showImageEnvelope = hasPages && covered;
  useEffect(() => {
    document.body.style.overflow = showImageEnvelope ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showImageEnvelope]);

  const P = ({ name, children }) => <Page name={name} theme={theme}>{children}</Page>;

  return (
    <>
      {!hasPages && <Backdrop key={`art-${theme.id}`} art={scene.art} />}
      <Particles key={`p-${theme.id}`} kind={scene.particles} count={scene.particles === 'ember' ? 28 : scene.particles === 'rice' ? 40 : 22} />
      {invite.music && <audio ref={audioRef} src={invite.music} loop />}
      {invite.music && opened && <MusicButton audioRef={audioRef} />}
      <ThemePicker themes={themes} value={theme.id} onChange={setThemeId} />
      {showImageEnvelope && (
        <ImageEnvelope key={`env-${theme.id}`} invite={invite} theme={theme} onStart={handleOpen} onDone={() => setCovered(false)} />
      )}
      {!opened && !hasPages ? (
        <Envelope key={`env-${theme.id}`} invite={invite} scene={scene} onOpen={handleOpen} />
      ) : !opened ? null : (
        <main className={`invite ${hasPages ? 'with-pages' : ''}`}>
          <P name="intro"><Hero invite={invite} scene={scene} theme={theme} /></P>
          <P name="blessings"><Blessings invite={invite} /></P>
          <P name="scratch">
            <div className="stack">
              <ScratchCard key={theme.id} invite={invite} />
              <Countdown invite={invite} />
            </div>
          </P>
          <P name="ceremonies"><Events invite={invite} scene={scene} /></P>
          <P name="gallery"><Gallery invite={invite} /></P>
          <P name="venue"><Venue invite={invite} /></P>
          <P name="rsvp"><Rsvp invite={invite} /></P>
          <P name="closing">
            <footer className="footer">
              <p className="muted">We can't wait to celebrate with you.</p>
              <p className="muted">Come with love and leave with sweet memories.</p>
              <p className="script big">
                {invite.couple.first} &amp; {invite.couple.second}
              </p>
              <small>{invite.credit}</small>
            </footer>
          </P>
        </main>
      )}
    </>
  );
}

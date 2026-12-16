import React, { useEffect, useState } from 'react';

// Floating play/pause button for the background song.
// Drop the file at public/music/song.mp3 (path is set by `music` in src/data/invite.json).
export default function MusicButton({ audioRef }) {
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    const err = () => setMissing(true);
    a.addEventListener('play', on);
    a.addEventListener('pause', off);
    a.addEventListener('error', err);
    return () => {
      a.removeEventListener('play', on);
      a.removeEventListener('pause', off);
      a.removeEventListener('error', err);
    };
  }, [audioRef]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a || missing) return;
    if (a.paused) a.play().catch(() => setMissing(true));
    else a.pause();
  };

  return (
    <button
      className={`music-btn ${playing ? 'on' : ''} ${missing ? 'missing' : ''}`}
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      title={missing ? 'Add a song at public/music/song.mp3' : playing ? 'Pause music' : 'Play music'}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="16" r="2.5" />
      </svg>
      {!playing && <i className="slash" />}
    </button>
  );
}

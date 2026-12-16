import React from 'react';

// Wraps a section as a full-screen page with its own background image.
// Templates without artwork (or pages without an image) render the children as-is.
//
// Structure: .page-wrap spans the whole screen and shows a blurred copy of the same
// image (wide screens only); .page is the sharp phone-width column on top.
//
// Background layers (top to bottom): page image, optional overlay, optional fallback
// image. A page image that fails to load (e.g. the file isn't exported yet) is
// skipped by the browser, so the fallback shows through.
export default function Page({ name, theme, children }) {
  const art = theme.images;
  const src = art.pages?.[name];
  if (!src) return <>{children}</>;

  const overlay = art.overlays?.[name];
  const fb = art.fallbacks?.[name];
  const build = (first) => {
    const layers = [`url(${first})`];
    if (overlay) layers.push(overlay);
    if (fb?.overlay) layers.push(fb.overlay);
    if (fb?.src) layers.push(`url(${fb.src})`);
    return layers.join(', ');
  };
  const bg = build(src);
  const wo = art.wideOverlays?.[name];
  const wide = art.wide?.[name] ? (wo ? `${wo}, ` : '') + build(art.wide[name]) : bg;

  const cls = ['page', `page-${name}`, art.tones?.[name] === 'dark' ? 'tone-dark' : '', art.align?.[name] === 'top' ? 'align-top' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className="page-wrap" style={{ '--bg-tall': bg, '--bg-wide': wide, '--pos-tall': art.positions?.[name]?.tall || 'center', '--pos-wide': art.positions?.[name]?.wide || 'center' }}>
      <div className={cls}>
        {children}
      </div>
    </div>
  );
}

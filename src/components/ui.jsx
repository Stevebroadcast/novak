import React, { useState } from 'react';

/* ---------- Wordmark ---------------------------------------------------
 * The NØVAK mark: expanded black capitals with a custom Ø whose slash is
 * set in Signal Red. Pure type + CSS, so it scales crisply anywhere.
 */
export function Wordmark({ size = 'md', className = '' }) {
  return (
    <span className={`wordmark wordmark--${size} ${className}`} aria-label="NØVAK" role="img">
      <span aria-hidden="true">N</span>
      <span className="wordmark__o" aria-hidden="true">O</span>
      <span aria-hidden="true">VAK</span>
    </span>
  );
}

/* ---------- Icons: one 24px grid, 1.6px stroke, square caps ------------ */
const ICON_PATHS = {
  bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  menu: <><path d="M3 7h18" /><path d="M3 12h18" /><path d="M3 17h12" /></>,
  close: <><path d="M5 5l14 14" /><path d="M19 5L5 19" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  minus: <path d="M5 12h14" />,
  arrow: <><path d="M4 12h15" /><path d="M13 6l6 6-6 6" /></>,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  eye: <><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
};

export function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ---------- Badge ------------------------------------------------------- */
export function Badge({ type, label }) {
  if (!type) return null;
  return <span className={`badge badge--${type}`}>{label}</span>;
}

/* ---------- SmartImage --------------------------------------------------
 * Shows a shimmer while loading, then the photo. If the photo fails
 * (offline, blocked, removed), swaps to the generated fallback.
 */
export function SmartImage({ src, fallback, alt, className = '', position = '50% 50%', eager = false }) {
  const [status, setStatus] = useState('loading');
  const [failedSrc, setFailedSrc] = useState(null);
  const usingFallback = failedSrc === src;
  const shown = usingFallback ? fallback : src;

  return (
    <span className={`smart-img ${className}`} data-status={usingFallback ? 'fallback' : status}>
      <img
        src={shown}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: usingFallback ? '50% 50%' : position }}
        onLoad={() => setStatus('loaded')}
        onError={() => { if (!usingFallback) setFailedSrc(src); setStatus('loaded'); }}
      />
    </span>
  );
}

/* ---------- Section heading -------------------------------------------- */
export function SectionHead({ eyebrow, title, children, id }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title" id={id}>{title}</h2>
      {children}
    </div>
  );
}

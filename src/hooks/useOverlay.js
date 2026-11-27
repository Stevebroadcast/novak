import { useEffect, useRef } from 'react';

/**
 * Shared behaviour for modal surfaces (drawer, quick view, mobile menu):
 * Escape closes, body scroll locks, focus moves in and is restored on close,
 * and Tab is trapped inside the panel.
 */
export function useOverlay(open, onClose) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const panel = panelRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusables = () =>
      panel
        ? Array.from(panel.querySelectorAll('button:not([disabled]), a[href], input, select, [tabindex]:not([tabindex="-1"])'))
        : [];

    const raf = window.requestAnimationFrame(() => {
      const first = panel && (panel.querySelector('[data-autofocus]') || focusables()[0]);
      if (first) first.focus({ preventScroll: true });
    });

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); closeRef.current(); return; }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    document.addEventListener('keydown', onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus({ preventScroll: true });
    };
  }, [open]);

  return panelRef;
}

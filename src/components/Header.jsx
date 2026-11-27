import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useOverlay } from '../hooks/useOverlay.js';
import { Wordmark, Icon } from './ui.jsx';

const NAV = ['shop', 'lookbook', 'craft', 'faq'];

function LanguageSwitch({ className = '' }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t.a11y.language}>
      {['en', 'fr'].map((code) => (
        <button key={code} type="button" className={lang === code ? 'is-active' : ''}
          aria-pressed={lang === code} onClick={() => setLang(code)}>
          {code.toUpperCase()}
        </button>
      ))}
      <span className="lang-switch__thumb" data-pos={lang} aria-hidden="true" />
    </div>
  );
}

function BagButton() {
  const { count, openCart } = useCart();
  const { t } = useLanguage();
  return (
    <button type="button" className="bag-btn" onClick={openCart} aria-label={`${t.a11y.openBag} (${count})`}>
      <Icon name="bag" size={22} />
      {/* Re-keyed on change so the bump animation replays */}
      <span key={count} className={`bag-btn__count ${count ? 'is-filled' : ''}`}>{count}</span>
    </button>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useOverlay(menuOpen, () => setMenuOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="demo-bar"><div className="wrap">{t.demoBar}</div></div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap site-header__inner">
          <button type="button" className="icon-btn menu-toggle" aria-label={t.a11y.openMenu}
            aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Icon name="menu" size={22} />
          </button>
          <nav className="main-nav" aria-label="Primary">
            {NAV.map((key) => <a key={key} href={`#${key}`}>{t.nav[key]}</a>)}
          </nav>
          <a href="#top" className="site-header__logo" aria-label={t.a11y.home}>
            <Wordmark size="md" />
          </a>
          <div className="site-header__actions">
            <LanguageSwitch className="hide-sm" />
            <BagButton />
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu__scrim" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu__panel" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <Wordmark size="sm" />
            <button type="button" className="icon-btn" aria-label={t.a11y.closeMenu} data-autofocus
              onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {NAV.map((key, i) => (
              <a key={key} href={`#${key}`} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: menuOpen ? `${80 + i * 45}ms` : '0ms' }}>
                <span className="mobile-menu__idx">0{i + 1}</span>{t.nav[key]}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <LanguageSwitch />
            <p>{t.demoBar}</p>
          </div>
        </div>
      </div>
    </>
  );
}

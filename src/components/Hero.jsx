import React from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { IMAGES } from '../data/images.js';
import { editorialImage } from '../lib/fallbackImage.js';
import { SmartImage, Icon } from './ui.jsx';

const HERO_FALLBACK = editorialImage('hoodie', '#E6E1D6');

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media">
        <SmartImage src={IMAGES.hero} fallback={HERO_FALLBACK} alt="Model in a hooded top, black-and-white campaign photograph" position="50% 30%" eager className="photo" />
        <span className="hero__caption">{t.hero.caption}</span>
        <span className="hero__ghost" aria-hidden="true">Ø</span>
      </div>
      <div className="wrap hero__content">
        <p className="eyebrow eyebrow--light"><span className="dot" aria-hidden="true" />{t.hero.eyebrow}</p>
        <h1 className="hero__title" id="hero-title">
          {t.hero.title.map((line, i) => (
            <span key={line + i} className="hero__line" style={{ animationDelay: `${120 + i * 90}ms` }}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <div className="hero__foot">
          <p className="hero__body">{t.hero.body}</p>
          <div className="hero__ctas">
            <a href="#shop" className="btn btn--red">{t.hero.shop}<Icon name="arrow" size={18} /></a>
            <a href="#lookbook" className="btn btn--ghost-light">{t.hero.lookbook}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const { t } = useLanguage();
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="marquee" aria-label={t.marquee.join(' · ')}>
      <div className="marquee__track" aria-hidden="true">
        {items.map((item, i) => (
          <span key={i} className="marquee__item">{item}<span className="marquee__sep">Ø</span></span>
        ))}
      </div>
    </div>
  );
}

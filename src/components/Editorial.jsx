import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { IMAGES } from '../data/images.js';
import { PRODUCTS } from '../data/products.js';
import { editorialImage, garmentImage } from '../lib/fallbackImage.js';
import { isValidEmail } from '../lib/format.js';
import { SmartImage, SectionHead, Icon, Wordmark } from './ui.jsx';

const LOOK_FALLBACKS = [editorialImage('hoodie', '#151515'), editorialImage('jacket', '#3A3B3D'), editorialImage('pants', '#C8BEA7')];
const CRAFT_FALLBACK = garmentImage('jacket', '#151515', { bg1: '#DADAD5', bg2: '#A9A9A3' });

export function Lookbook({ onQuickView }) {
  const { t } = useLanguage();
  return (
    <section className="section lookbook" id="lookbook" aria-labelledby="look-title">
      <div className="wrap">
        <SectionHead eyebrow={t.lookbook.eyebrow} title={t.lookbook.title} id="look-title" />
        <div className="looks">
          {t.lookbook.looks.map((look, i) => {
            const product = PRODUCTS.find((p) => p.id === look.product);
            return (
              <figure key={look.label} className={`look look--${i + 1}`}>
                <button type="button" className="look__media" onClick={() => onQuickView(product)}
                  aria-label={`${t.lookbook.shopLook}: ${look.items}`}>
                  <SmartImage src={IMAGES.lookbook[i]} fallback={LOOK_FALLBACKS[i]} alt="" className="photo" position="50% 30%" />
                  <span className="look__cta">{t.lookbook.shopLook}<Icon name="arrow" size={16} /></span>
                </button>
                <figcaption>
                  <span className="look__label">{look.label}</span>
                  <span>{look.items}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Craft() {
  const { t } = useLanguage();
  return (
    <section className="craft" id="craft" aria-labelledby="craft-title">
      <div className="craft__media">
        <SmartImage src={IMAGES.craft} fallback={CRAFT_FALLBACK} alt="Close-up of a black jacket hanging on a rope" className="photo" position="50% 40%" />
      </div>
      <div className="craft__body">
        <SectionHead eyebrow={t.craft.eyebrow} title={t.craft.title} id="craft-title">
          <p className="lede">{t.craft.body}</p>
        </SectionHead>
        <dl className="specs">
          {t.craft.specs.map((s) => (
            <div key={s.label} className="spec">
              <dt><span className="spec__value">{s.value}</span><span className="spec__unit">{s.unit}</span></dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} id="faq-title" />
        <div className="accordion">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`acc ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{item.q}</span>
                    <span className="acc__icon" aria-hidden="true"><Icon name="plus" size={18} /></span>
                  </button>
                </h3>
                <div className="acc__panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{item.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(null);

  const validate = (v) => (!v.trim() ? t.newsletter.errorEmpty : !isValidEmail(v) ? t.newsletter.errorInvalid : '');

  function onSubmit(e) {
    e.preventDefault();
    const err = validate(email);
    setTouched(true);
    setError(err);
    if (!err) { setDone(email.trim()); setEmail(''); setTouched(false); }
  }

  return (
    <section className="newsletter" aria-labelledby="nl-title">
      <div className="wrap newsletter__inner">
        <div>
          <p className="eyebrow eyebrow--light">{t.newsletter.eyebrow}</p>
          <h2 className="newsletter__title" id="nl-title">{t.newsletter.title}</h2>
        </div>
        <form className="nl-form" onSubmit={onSubmit} noValidate>
          {done ? (
            <p className="nl-form__success" role="status"><Icon name="check" size={18} />{t.newsletter.success(done)}</p>
          ) : (
            <>
              <label htmlFor="nl-email">{t.newsletter.label}</label>
              <div className={`nl-form__row ${touched && error ? 'has-error' : ''}`}>
                <input id="nl-email" type="email" inputMode="email" autoComplete="email" value={email}
                  placeholder={t.newsletter.placeholder} aria-invalid={Boolean(touched && error)}
                  aria-describedby="nl-msg"
                  onChange={(e) => { setEmail(e.target.value); if (touched) setError(validate(e.target.value)); }}
                  onBlur={() => { if (email) { setTouched(true); setError(validate(email)); } }} />
                <button type="submit" className="btn btn--red">{t.newsletter.submit}</button>
              </div>
              <p id="nl-msg" className={touched && error ? 'nl-form__error' : 'nl-form__note'} role={touched && error ? 'alert' : undefined}>
                {touched && error ? error : t.newsletter.note}
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  // One href per link label, in the same order as translations.footer.links
  const hrefs = {
    shop: ['#shop', '#shop', '#shop', '#shop'],
    help: ['#faq', '#faq', '#faq', '#faq'],
    studio: ['#lookbook', '#craft', '#top'],
  };
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Wordmark size="sm" />
            <p>{t.footer.tagline}</p>
          </div>
          {['shop', 'help', 'studio'].map((col) => (
            <nav key={col} className="footer__col" aria-label={t.footer[col]}>
              <p className="footer__h">{t.footer[col]}</p>
              <ul>{t.footer.links[col].map((l, i) => <li key={l}><a href={hrefs[col][i]}>{l}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer__mega" aria-hidden="true"><Wordmark size="xl" /></div>
        <div className="footer__legal">
          <p>{t.footer.disclaimer}</p>
          <p>{t.footer.credits}</p>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}

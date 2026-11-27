import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useOverlay } from '../hooks/useOverlay.js';
import { formatPrice } from '../lib/format.js';
import { garmentImage } from '../lib/fallbackImage.js';
import { FREE_SHIPPING, PRODUCTS } from '../data/products.js';
import { SmartImage, Icon, Wordmark } from './ui.jsx';

function CartLine({ line }) {
  const { t, lang } = useLanguage();
  const { setQty, removeItem } = useCart();
  const fallback = useMemo(() => garmentImage(line.product.kind, line.colorObj.hex), [line.product.kind, line.colorObj.hex]);
  return (
    <li className="line">
      <div className="line__img">
        <SmartImage src={line.product.image} fallback={fallback} alt="" position={line.product.position} className="photo photo--color" />
      </div>
      <div className="line__body">
        <div className="line__top">
          <p className="line__name">{line.product.name.replace('NØVAK ', '')}</p>
          <p className="line__price">{formatPrice(line.total, lang)}</p>
        </div>
        <p className="line__meta">{line.colorObj[lang]} · {line.size}</p>
        <div className="line__bottom">
          <div className="stepper" role="group" aria-label={t.cart.qty}>
            <button type="button" aria-label={t.cart.decrease} onClick={() => setQty(line.key, line.qty - 1)}><Icon name="minus" size={14} /></button>
            <span aria-live="polite">{line.qty}</span>
            <button type="button" aria-label={t.cart.increase} disabled={line.qty >= 9} onClick={() => setQty(line.key, line.qty + 1)}><Icon name="plus" size={14} /></button>
          </div>
          <button type="button" className="text-btn" onClick={() => removeItem(line.key)}>{t.cart.remove}</button>
        </div>
      </div>
    </li>
  );
}

function EmptyBag({ onPick }) {
  const { t } = useLanguage();
  const { closeCart } = useCart();
  return (
    <div className="empty-bag">
      <div className="empty-bag__mark" aria-hidden="true">
        <svg viewBox="0 0 120 120" width="120" height="120">
          <path d="M28 40h64l-5 62H33L28 40Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M46 40v-8a14 14 0 0 1 28 0v8" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="72" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M48 86L72 58" stroke="var(--red)" strokeWidth="3" />
        </svg>
      </div>
      <p className="empty-bag__title">{t.cart.emptyTitle}</p>
      <p className="empty-bag__body">{t.cart.emptyBody}</p>
      <button type="button" className="btn btn--dark btn--block" onClick={() => onPick(PRODUCTS.find((p) => p.id === 'signature-hoodie'))}>
        {t.cart.emptyCta}<Icon name="arrow" size={18} />
      </button>
      <a href="#shop" className="text-btn" onClick={closeCart}>{t.cart.browse}</a>
    </div>
  );
}

export function CartDrawer({ onQuickView }) {
  const { t, lang } = useLanguage();
  const { lines, count, subtotal, isOpen, closeCart, clear } = useCart();
  const panelRef = useOverlay(isOpen, closeCart);
  const [stage, setStage] = useState('idle'); // idle | processing | done

  useEffect(() => { if (!isOpen) setStage('idle'); }, [isOpen]);

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  function demoCheckout() {
    setStage('processing');
    window.setTimeout(() => { clear(); setStage('done'); }, 1400);
  }

  return (
    <div className={`drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="drawer__scrim" onClick={closeCart} />
      <aside className="drawer__panel" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="bag-title">
        <div className="drawer__head">
          <h2 id="bag-title">{t.cart.title} <span className="drawer__count">({count})</span></h2>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label={t.a11y.close} tabIndex={isOpen ? 0 : -1}>
            <Icon name="close" size={22} />
          </button>
        </div>

        {stage === 'done' ? (
          <div className="empty-bag">
            <Wordmark size="lg" />
            <p className="empty-bag__title">{t.cart.demoDone}</p>
            <button type="button" className="btn btn--dark btn--block" onClick={closeCart}>{t.a11y.close}</button>
          </div>
        ) : lines.length === 0 ? (
          isOpen && <EmptyBag onPick={(p) => { closeCart(); window.setTimeout(() => onQuickView(p), 260); }} />
        ) : (
          <>
            <div className="ship-meter">
              <p>{remaining > 0 ? t.cart.toFree(formatPrice(remaining, lang)) : t.cart.freeReached}</p>
              <div className="ship-meter__bar"><span style={{ width: `${progress}%` }} /></div>
            </div>
            <ul className="drawer__lines">
              {lines.map((l) => <CartLine key={l.key} line={l} />)}
            </ul>
            <div className="drawer__foot">
              <dl className="totals">
                <div><dt>{t.cart.subtotal}</dt><dd>{formatPrice(subtotal, lang)}</dd></div>
                <div><dt>{t.cart.shipping}</dt><dd>{remaining > 0 ? t.cart.shippingNote : t.cart.shippingFree}</dd></div>
              </dl>
              <button type="button" className="btn btn--red btn--block" onClick={demoCheckout} disabled={stage === 'processing'}>
                {stage === 'processing' ? <span className="spinner" aria-label="Processing" /> : <>{t.cart.checkout}<Icon name="arrow" size={18} /></>}
              </button>
              <p className="demo-note">{t.cart.demoCheckout}</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast, openCart, dismissToast } = useCart();
  const { t, lang } = useLanguage();
  if (!toast) return null;
  const product = PRODUCTS.find((p) => p.id === toast.id);
  const color = product.colors.find((c) => c.id === toast.color);
  return (
    <div className="toast" role="status" key={toast.at}>
      <span className="toast__check"><Icon name="check" size={16} /></span>
      <div className="toast__text">
        <strong>{t.toast.added}</strong>
        <span>{product.name.replace('NØVAK ', '')} · {color ? color[lang] : ''} · {toast.size}</span>
      </div>
      <button type="button" className="toast__btn" onClick={openCart}>{t.toast.view}</button>
      <button type="button" className="toast__x" onClick={dismissToast} aria-label={t.a11y.close}><Icon name="close" size={16} /></button>
    </div>
  );
}

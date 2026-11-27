import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useOverlay } from '../hooks/useOverlay.js';
import { formatPrice } from '../lib/format.js';
import { garmentImage } from '../lib/fallbackImage.js';
import { SmartImage, Badge, Icon } from './ui.jsx';

function ColorPicker({ colors, value, onChange, lang, label }) {
  const current = colors.find((c) => c.id === value);
  return (
    <fieldset className="picker">
      <legend className="picker__legend">{label}<span>{current ? current[lang] : ''}</span></legend>
      <div className="picker__colors">
        {colors.map((c) => (
          <button key={c.id} type="button" className={`color-opt ${value === c.id ? 'is-active' : ''}`}
            aria-pressed={value === c.id} aria-label={c[lang]} onClick={() => onChange(c.id)}>
            <span style={{ background: c.hex }} />
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function SizePicker({ sizes, soldOut, value, onChange, t, showError }) {
  return (
    <fieldset className="picker">
      <legend className="picker__legend">{t.product.size}
        {showError && <span className="picker__error" role="alert">{t.product.selectSize}</span>}
      </legend>
      <div className="picker__sizes">
        {sizes.map((s) => {
          const out = soldOut.includes(s);
          return (
            <button key={s} type="button" disabled={out}
              className={`size-opt ${value === s ? 'is-active' : ''} ${out ? 'is-out' : ''} ${s.length > 3 ? 'is-wide' : ''}`}
              aria-pressed={value === s} aria-label={out ? `${s}, ${t.product.soldOut}` : s}
              onClick={() => onChange(s)}>
              {s}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function QuickView({ product, onClose }) {
  const { t, lang } = useLanguage();
  const { addItem } = useCart();
  const open = Boolean(product);
  const panelRef = useOverlay(open, onClose);

  const [color, setColor] = useState(null);
  const [size, setSize] = useState(null);
  const [showError, setShowError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setColor(product.colors[0].id);
    setSize(product.sizes.length === 1 ? product.sizes[0] : null);
    setShowError(false);
    setJustAdded(false);
  }, [product]);

  const colorHex = product ? (product.colors.find((c) => c.id === color) || product.colors[0]).hex : '#111';
  const fallback = useMemo(() => (product ? garmentImage(product.kind, colorHex) : ''), [product, colorHex]);

  if (!product) return <div className="qv" aria-hidden="true" />;

  function handleAdd() {
    if (!size) { setShowError(true); return; }
    addItem(product.id, size, color);
    setJustAdded(true);
    window.setTimeout(onClose, 650);
  }

  return (
    <div className="qv is-open">
      <div className="qv__scrim" onClick={onClose} />
      <div className="qv__panel" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="qv-title">
        <button type="button" className="icon-btn qv__close" onClick={onClose} aria-label={t.a11y.close}>
          <Icon name="close" size={22} />
        </button>
        <div className="qv__media">
          <SmartImage src={product.image} fallback={fallback} alt={product.name} position={product.position} className="photo photo--color" />
          <span className="card__badges">
            <Badge type={product.badge} label={product.badge ? t.badge[product.badge] : ''} />
          </span>
        </div>
        <div className="qv__body">
          <p className="eyebrow">{t.shop.categories[product.category]}</p>
          <h2 className="qv__title" id="qv-title">{product.name}</h2>
          <p className="qv__price">{formatPrice(product.price, lang)}</p>
          <p className="qv__desc">{product.description[lang]}</p>

          <ColorPicker colors={product.colors} value={color} onChange={setColor} lang={lang} label={t.product.color} />
          <SizePicker sizes={product.sizes} soldOut={product.soldOut} value={size} t={t} showError={showError}
            onChange={(s) => { setSize(s); setShowError(false); }} />

          <button type="button" className={`btn btn--red btn--block ${justAdded ? 'is-done' : ''}`} onClick={handleAdd}>
            {justAdded ? <><Icon name="check" size={18} />{t.product.added}</> : <>{t.product.add}<span className="btn__price">{formatPrice(product.price, lang)}</span></>}
          </button>

          <dl className="qv__specs">
            <div><dt>{t.product.fabric}</dt><dd>{product.fabric[lang]}</dd></div>
            {product.category !== 'accessories' && <div><dt>{t.product.fit}</dt><dd>{t.product.sizeGuide}</dd></div>}
          </dl>
          <p className="demo-note">{t.product.demo}</p>
        </div>
      </div>
    </div>
  );
}

import React, { useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { formatPrice } from '../lib/format.js';
import { garmentImage } from '../lib/fallbackImage.js';
import { SmartImage, Badge, Icon } from './ui.jsx';

export function ProductCard({ product, index, onQuickView }) {
  const { t, lang } = useLanguage();
  const fallback = useMemo(() => garmentImage(product.kind, product.colors[0].hex), [product]);

  return (
    <article className="card" style={{ animationDelay: `${index * 55}ms` }}>
      <button type="button" className="card__media" onClick={() => onQuickView(product)}
        aria-label={`${t.shop.quickView}: ${product.name}`}>
        <SmartImage src={product.image} fallback={fallback} alt="" position={product.position} className="photo" />
        <span className="card__badges">
          <Badge type={product.badge} label={product.badge ? t.badge[product.badge] : ''} />
        </span>
        <span className="card__quick"><Icon name="eye" size={16} />{t.shop.quickView}</span>
      </button>
      <div className="card__info">
        <div className="card__row">
          <h3 className="card__name">
            <button type="button" onClick={() => onQuickView(product)}>{product.name.replace('NØVAK ', '')}</button>
          </h3>
          <span className="card__price">{formatPrice(product.price, lang)}</span>
        </div>
        <div className="card__row card__row--meta">
          <span className="card__cat">{t.shop.categories[product.category]}</span>
          <span className="swatches" aria-label={t.shop.colors(product.colors.length)}>
            {product.colors.map((c) => (
              <span key={c.id} className="swatch" style={{ background: c.hex }} title={c[lang]} />
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}

export function ProductSkeleton() {
  return (
    <div className="card card--skeleton" aria-hidden="true">
      <div className="card__media shimmer" />
      <div className="card__info">
        <span className="shimmer line line--lg" />
        <span className="shimmer line line--sm" />
      </div>
    </div>
  );
}

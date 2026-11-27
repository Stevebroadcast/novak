import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { PRODUCTS, CATEGORIES } from '../data/products.js';
import { ProductCard, ProductSkeleton } from './ProductCard.jsx';
import { SectionHead, Icon } from './ui.jsx';

export function ProductGrid({ onQuickView }) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [flags, setFlags] = useState({ new: false, best: false });
  const [sort, setSort] = useState('featured');

  // Simulated catalogue fetch so the skeleton state is visible.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = useMemo(() => {
    let list = PRODUCTS.filter((p) => category === 'all' || p.category === category);
    if (flags.new || flags.best) {
      list = list.filter((p) => (flags.new && p.badge === 'new') || (flags.best && p.badge === 'best'));
    }
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, flags, sort]);

  const filterKey = `${category}-${flags.new}-${flags.best}-${sort}`;
  const clearFilters = () => { setCategory('all'); setFlags({ new: false, best: false }); setSort('featured'); };

  return (
    <section className="section shop" id="shop" aria-labelledby="shop-title">
      <div className="wrap">
        <div className="shop__head">
          <SectionHead eyebrow={t.shop.eyebrow} title={t.shop.title} id="shop-title" />
          <p className="shop__count" aria-live="polite">{t.shop.count(visible.length)}</p>
        </div>

        <div className="filters">
          <div className="chips" role="group" aria-label={t.shop.eyebrow}>
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className={`chip ${category === c ? 'is-active' : ''}`}
                aria-pressed={category === c} onClick={() => setCategory(c)}>
                {t.shop.categories[c]}
              </button>
            ))}
          </div>
          <div className="filters__right">
            {[['new', t.shop.newOnly], ['best', t.shop.bestOnly]].map(([key, label]) => (
              <button key={key} type="button" className={`toggle ${flags[key] ? 'is-active' : ''}`}
                aria-pressed={flags[key]} onClick={() => setFlags((f) => ({ ...f, [key]: !f[key] }))}>
                <span className="toggle__box">{flags[key] && <Icon name="check" size={12} />}</span>{label}
              </button>
            ))}
            <label className="sort" htmlFor="sort-select">
              <span>{t.shop.sort}</span>
              <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(t.shop.sortOptions).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>
        </div>

        {loading ? (
          <div className="grid" aria-busy="true">
            {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
          </div>
        ) : visible.length ? (
          <div className="grid" key={filterKey}>
            {visible.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={onQuickView} />)}
          </div>
        ) : (
          <div className="filtered-empty">
            <span className="filtered-empty__mark" aria-hidden="true">Ø</span>
            <p className="filtered-empty__title">{t.shop.emptyTitle}</p>
            <p>{t.shop.emptyBody}</p>
            <button type="button" className="btn btn--dark" onClick={clearFilters}>{t.shop.clear}</button>
          </div>
        )}
        <p className="demo-note">{t.shop.demoNote}</p>
      </div>
    </section>
  );
}

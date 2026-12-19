import React from 'react';

const TICKER_ITEMS = [
  'Dancow Indonesia Cerdas',
  'Djarum 76 Festival IAK',
  'Samsung Quest #GalaxyS25',
  'Himbara Gala Dinner',
  'Sukun Indonesia',
  'Pevita Store',
  'Pevita Workspace',
  'Pevita Hub',
  'Explicator Web',
  'BNN Kab. Trenggalek',
  'UIN SATU Tulungagung'
];

export default function BrandTicker({ lang }) {
  return (
    <div
      className="brand-ticker-band"
      aria-label={lang === 'id' ? 'Daftar klien dan karya' : 'Clients and featured works'}
    >
      <div className="brand-ticker-mask">
        <div className="brand-ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="brand-ticker-group" aria-hidden={dup === 1 ? 'true' : undefined}>
              {TICKER_ITEMS.map((item, idx) => (
                <span key={`${dup}-${item}`} className="brand-ticker-item">
                  <span className={idx % 2 === 1 ? 'brand-ticker-serif' : 'brand-ticker-sans'}>
                    {item}
                  </span>
                  <span className="brand-ticker-sep" aria-hidden="true">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

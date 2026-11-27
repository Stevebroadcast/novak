/*
 * Generated studio fallback.
 * When a photo can't load, NØVAK shows a still-life of the garment on a
 * seamless studio backdrop, drawn as SVG in the selected colour.
 */

const BODY_LONG =
  'M130 150 L172 128 Q200 146 228 128 L270 150 L300 190 L322 352 L292 360 L272 236 L272 402 Q200 410 128 402 L128 236 L108 360 L78 352 L100 190 Z';

const SHAPES = {
  tee: {
    main: 'M128 150 L172 128 Q200 146 228 128 L272 150 L318 196 L290 226 L270 212 L270 398 Q200 406 130 398 L130 212 L110 226 L82 196 Z',
    extra: '',
    lines: 'M172 128 Q200 152 228 128 M150 300 Q160 340 152 390 M248 300 Q240 340 250 390',
    label: [188, 146],
  },
  sweat: {
    main: BODY_LONG,
    extra: '<path d="M128 386 L272 386 L272 402 Q200 410 128 402 Z" fill="#000" opacity=".12"/>',
    lines: 'M172 128 Q200 152 228 128 M190 140 L200 160 L210 140 M292 344 L320 338 M108 344 L80 338',
    label: [188, 160],
  },
  hoodie: {
    main: BODY_LONG,
    extra:
      '<path d="M168 134 Q158 82 200 76 Q242 82 232 134 Q200 160 168 134 Z" fill="COLOR"/>' +
      '<path d="M168 134 Q158 82 200 76 Q242 82 232 134 Q200 160 168 134 Z" fill="url(#sheen)"/>' +
      '<path d="M178 132 Q174 98 200 94 Q226 98 222 132 Q200 146 178 132 Z" fill="#000" opacity=".28"/>' +
      '<path d="M160 318 L240 318 L254 372 L146 372 Z" fill="#000" opacity=".12"/>',
    lines: 'M192 142 L190 210 M208 142 L210 210',
    label: [188, 380],
  },
  jacket: {
    main: BODY_LONG,
    extra:
      '<path d="M170 132 L200 154 L230 132 L224 108 L176 108 Z" fill="COLOR"/>' +
      '<path d="M170 132 L200 154 L230 132 L224 108 L176 108 Z" fill="#000" opacity=".18"/>',
    lines: 'M200 112 L200 404 M150 290 L170 330 M250 290 L230 330',
    label: [204, 120],
  },
  pants: {
    main: 'M138 108 L262 108 L280 424 L220 428 L200 196 L180 428 L120 424 Z',
    extra: '<path d="M138 108 L262 108 L263 126 L137 126 Z" fill="#000" opacity=".16"/>',
    lines: 'M200 126 L200 196 M160 140 L168 420 M240 140 L232 420',
    label: [146, 112],
  },
  cargo: {
    main: 'M138 108 L262 108 L280 424 L220 428 L200 196 L180 428 L120 424 Z',
    extra:
      '<path d="M138 108 L262 108 L263 126 L137 126 Z" fill="#000" opacity=".16"/>' +
      '<rect x="124" y="250" width="44" height="62" rx="3" fill="#000" opacity=".13"/>' +
      '<rect x="232" y="250" width="44" height="62" rx="3" fill="#000" opacity=".13"/>',
    lines: 'M200 126 L200 196 M124 262 L168 262 M232 262 L276 262 M150 360 Q160 370 170 360 M230 360 Q240 370 250 360',
    label: [146, 112],
  },
  cap: {
    main: 'M118 282 Q114 176 200 168 Q286 176 282 282 Z',
    extra:
      '<path d="M112 280 Q200 296 334 284 Q338 314 300 320 Q200 326 118 306 Q102 296 112 280 Z" fill="COLOR"/>' +
      '<path d="M112 280 Q200 296 334 284 Q338 314 300 320 Q200 326 118 306 Q102 296 112 280 Z" fill="#000" opacity=".2"/>' +
      '<circle cx="200" cy="170" r="7" fill="COLOR"/>',
    lines: 'M200 170 L200 282 M200 170 Q150 200 146 282 M200 170 Q250 200 254 282',
    label: [186, 230],
  },
};

export function garmentImage(kind, color = '#151515', opts = {}) {
  const { bg1 = '#E7E7E3', bg2 = '#CFCFCA', shadow = 0.22 } = opts;
  const s = SHAPES[kind] || SHAPES.tee;
  const shadowY = kind === 'cap' ? 336 : 446;
  const extra = s.extra.split('COLOR').join(color);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient>
<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter>
<filter id="blur"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
<rect width="400" height="500" fill="url(#bg)"/>
<ellipse cx="200" cy="${shadowY}" rx="120" ry="12" fill="#000" opacity="${shadow}" filter="url(#blur)"/>
<path d="${s.main}" fill="${color}"/>
${extra}
<path d="${s.main}" fill="url(#sheen)"/>
<path d="${s.lines}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>
<path d="${s.main}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.5"/>
<rect x="${s.label[0]}" y="${s.label[1]}" width="24" height="9" fill="#C42219"/>
<rect width="400" height="500" filter="url(#grain)" opacity=".18"/>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/** Moody backdrop fallback for campaign / editorial frames. */
export function editorialImage(kind = 'hoodie', color = '#E6E1D6') {
  return garmentImage(kind, color, { bg1: '#2B2B2A', bg2: '#070707', shadow: 0.6 });
}

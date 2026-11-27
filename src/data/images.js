/*
 * NØVAK — image registry
 * ----------------------------------------------------------------
 * Every photograph used on the site is declared here, so real NØVAK
 * photography can replace the placeholders by editing one file.
 *
 * Current photos: Unsplash (free under the Unsplash License,
 * https://unsplash.com/license). They are demonstration imagery only
 * and do not depict NØVAK products.
 *
 * If a photo fails to load, <SmartImage> swaps in a generated
 * studio fallback (see src/lib/fallbackImage.js).
 */

const unsplash = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  hero: unsplash('photo-1569402184083-516dff77c3a4', 2000),
  lookbook: [
    unsplash('photo-1647797819874-f51a8a8fc5c0', 1400),
    unsplash('photo-1532332248682-206cc786359f', 1200),
    unsplash('photo-1584302052177-2e90841dad6a', 1200),
  ],
  craft: unsplash('photo-1622567893612-a5345baa5c9a', 1400),
  products: {
    'essential-oversized-tee': unsplash('photo-1583743814966-8936f5b7be1a'),
    'signature-hoodie': unsplash('photo-1677538537484-324385aff147'),
    'urban-cargo-pants': unsplash('photo-1511794322962-129ddbd0af38'),
    'minimal-zip-jacket': unsplash('photo-1523398002811-999ca8dec234'),
    'everyday-sweatshirt': unsplash('photo-1773864930485-affd6039a939'),
    'streetwear-tee': unsplash('photo-1618453292459-53424b66bb6a'),
    'relaxed-fit-pants': unsplash('photo-1584302052153-623ee529b70c'),
    'essential-cap': unsplash('photo-1606483956061-46a898dce538'),
  },
};

/*
 * DEMONSTRATION DATA — NØVAK is a fictional brand.
 * Prices (TND), sizes, colours and availability are invented for a
 * frontend portfolio project. Nothing here can be purchased.
 */
import { IMAGES } from './images.js';

const C = {
  black: { id: 'black', en: 'Black', fr: 'Noir', hex: '#151515' },
  bone: { id: 'bone', en: 'Bone', fr: 'Os', hex: '#E6E1D6' },
  red: { id: 'red', en: 'Signal Red', fr: 'Rouge signal', hex: '#C42219' },
  ash: { id: 'ash', en: 'Ash', fr: 'Cendre', hex: '#8E8E89' },
  olive: { id: 'olive', en: 'Olive', fr: 'Olive', hex: '#4D5039' },
  concrete: { id: 'concrete', en: 'Concrete', fr: 'Béton', hex: '#9D998F' },
  graphite: { id: 'graphite', en: 'Graphite', fr: 'Graphite', hex: '#3A3B3D' },
  heather: { id: 'heather', en: 'Heather Grey', fr: 'Gris chiné', hex: '#B9B9B3' },
  white: { id: 'white', en: 'Optic White', fr: 'Blanc optique', hex: '#F5F5F2' },
  sand: { id: 'sand', en: 'Sand', fr: 'Sable', hex: '#C8BEA7' },
};

export const PRODUCTS = [
  {
    id: 'essential-oversized-tee',
    name: 'NØVAK Essential Oversized Tee',
    category: 'tops',
    kind: 'tee',
    price: 89,
    badge: 'best',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: ['XS'],
    colors: [C.black, C.bone, C.red],
    fabric: { en: '240 GSM combed cotton jersey', fr: 'Jersey coton peigné 240 g/m²' },
    description: {
      en: 'Dropped shoulders, a boxy body and a heavy jersey that holds its shape after every wash.',
      fr: 'Épaules tombantes, coupe carrée et jersey épais qui garde sa tenue lavage après lavage.',
    },
    position: '50% 30%',
  },
  {
    id: 'signature-hoodie',
    name: 'NØVAK Signature Hoodie',
    category: 'tops',
    kind: 'hoodie',
    price: 189,
    badge: 'best',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    soldOut: [],
    colors: [C.black, C.ash, C.red],
    fabric: { en: '420 GSM brushed loopback fleece', fr: 'Molleton bouclé gratté 420 g/m²' },
    description: {
      en: 'Our heaviest fleece with a double-layer hood, ribbed cuffs and a tonal woven label at the hem.',
      fr: 'Notre molleton le plus dense, capuche doublée, poignets côtelés et étiquette tissée ton sur ton.',
    },
    position: '50% 25%',
  },
  {
    id: 'urban-cargo-pants',
    name: 'NØVAK Urban Cargo Pants',
    category: 'bottoms',
    kind: 'cargo',
    price: 219,
    badge: 'new',
    sizes: ['28', '30', '32', '34', '36'],
    soldOut: ['36'],
    colors: [C.black, C.olive, C.concrete],
    fabric: { en: '310 GSM cotton ripstop', fr: 'Ripstop coton 310 g/m²' },
    description: {
      en: 'Six-pocket ripstop with articulated knees and adjustable toggles at the ankle.',
      fr: 'Ripstop six poches, genoux articulés et cordons de serrage aux chevilles.',
    },
    position: '50% 60%',
  },
  {
    id: 'minimal-zip-jacket',
    name: 'NØVAK Minimal Zip Jacket',
    category: 'outerwear',
    kind: 'jacket',
    price: 289,
    badge: 'new',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colors: [C.black, C.graphite],
    fabric: { en: 'Water-repellent nylon twill, YKK zip', fr: 'Sergé nylon déperlant, zip YKK' },
    description: {
      en: 'A clean shell with a stand collar, hidden hand pockets and a two-way YKK zip.',
      fr: 'Une veste épurée à col montant, poches invisibles et zip YKK double sens.',
    },
    position: '50% 30%',
  },
  {
    id: 'everyday-sweatshirt',
    name: 'NØVAK Everyday Sweatshirt',
    category: 'tops',
    kind: 'sweat',
    price: 159,
    badge: null,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: ['L'],
    colors: [C.bone, C.heather, C.black],
    fabric: { en: '360 GSM loopback cotton', fr: 'Coton bouclé 360 g/m²' },
    description: {
      en: 'A relaxed crewneck with raglan sleeves and a reinforced V-insert at the collar.',
      fr: 'Un col rond décontracté aux manches raglan, avec empiècement en V renforcé.',
    },
    position: '50% 35%',
  },
  {
    id: 'streetwear-tee',
    name: 'NØVAK Streetwear Tee',
    category: 'tops',
    kind: 'tee',
    price: 99,
    badge: 'new',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    colors: [C.white, C.black],
    fabric: { en: '220 GSM garment-dyed cotton', fr: 'Coton teint en pièce 220 g/m²' },
    description: {
      en: 'Garment-dyed for a lived-in tone, finished with a small red Ø stitched at the chest.',
      fr: 'Teint en pièce pour un ton patiné, avec un petit Ø rouge brodé sur la poitrine.',
    },
    position: '50% 30%',
  },
  {
    id: 'relaxed-fit-pants',
    name: 'NØVAK Relaxed Fit Pants',
    category: 'bottoms',
    kind: 'pants',
    price: 179,
    badge: null,
    sizes: ['28', '30', '32', '34'],
    soldOut: [],
    colors: [C.black, C.graphite, C.sand],
    fabric: { en: 'Brushed cotton twill', fr: 'Sergé de coton gratté' },
    description: {
      en: 'A wide, straight leg with a soft elastic back waist and pressed front crease.',
      fr: 'Jambe large et droite, taille arrière élastiquée et pli marqué sur le devant.',
    },
    position: '50% 55%',
  },
  {
    id: 'essential-cap',
    name: 'NØVAK Essential Cap',
    category: 'accessories',
    kind: 'cap',
    price: 59,
    badge: 'best',
    sizes: ['One size'],
    soldOut: [],
    colors: [C.black, C.red, C.bone],
    fabric: { en: 'Washed cotton canvas, brass clasp', fr: 'Toile de coton lavée, boucle laiton' },
    description: {
      en: 'A six-panel cap in washed canvas with an embroidered wordmark and adjustable brass clasp.',
      fr: 'Casquette six panneaux en toile lavée, logo brodé et boucle réglable en laiton.',
    },
    position: '50% 50%',
  },
].map((p) => ({ ...p, image: IMAGES.products[p.id] }));

export const CATEGORIES = ['all', 'tops', 'bottoms', 'outerwear', 'accessories'];

/** Demo free-shipping threshold, in TND. */
export const FREE_SHIPPING = 300;

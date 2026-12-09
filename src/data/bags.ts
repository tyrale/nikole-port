// Construction notes come only from Nikole's own answers (private vault:
// source-materials/bag-wizard/answers). Unknown fields are left out, never guessed.
import type { ImageMetadata } from 'astro';

const img = import.meta.glob<{ default: ImageMetadata }>('../assets/bags/*.{jpg,png}', { eager: true });
const get = (name: string) => {
  const m = img[`../assets/bags/${name}`];
  if (!m) throw new Error(`missing bag image ${name}`);
  return m.default;
};

export type Spec = [label: string, value: string];
export interface Photo { src: ImageMetadata; alt: string; caption?: string }
export interface Bag {
  slug: string;
  no: number;
  name: string;
  type: 'Crossbody' | 'Backpack' | 'Messenger' | 'Duffel' | 'Pouch' | 'Tote';
  /** Panel image: a cut-out on oak tag, or a framed photo where a cut-out would lie. */
  panel: { src: ImageMetadata; kind: 'cut' | 'photo'; alt: string };
  specs: Spec[];
  note?: string;
  photos: Photo[];
}

const bag = (b: Omit<Bag, 'no'>, no: number): Bag => ({ ...b, no });

export const bags: Bag[] = [
  bag({
    slug: 'teal-beetle-sling', name: 'Teal beetle sling backpack', type: 'Backpack',
    panel: { src: get('bag02-1.jpg'), kind: 'photo', alt: 'Teal and charcoal beetle-shaped sling backpack worn across the back' },
    specs: [['Outer', 'Vinyl and fabric'], ['Closure', 'Zipper'], ['Strap', 'Fabric'], ['Hardware', 'D-rings'], ['Lining', 'Fabric'], ['Structure', 'Heavy fabrics and vinyl'], ['Edges', 'Turned and topstitched']],
    note: 'Intricate construction: each wing and the head are also pockets.',
    photos: [
      { src: get('bag02-2.jpg'), alt: 'Paper pattern pieces for the beetle sling laid out on the floor', caption: 'The pattern' },
      { src: get('bag02-1.jpg'), alt: 'Teal beetle sling backpack worn across the back', caption: 'The sample, worn' },
    ],
  }, 1),
  bag({
    slug: 'green-beetle-crossbody', name: 'Green beetle crossbody', type: 'Crossbody',
    panel: { src: get('bag01-panel.jpg'), kind: 'photo', alt: 'Beetle-shaped crossbody in green and white striped vinyl with a teal head panel and lime spots, standing on a porch step' },
    specs: [['Outer', 'Vinyl'], ['Closure', 'Zipper'], ['Strap', 'Vinyl'], ['Lining', 'Fabric'], ['Edges', 'Turned and topstitched']],
    note: 'Appliqué embellishment and embroidery.',
    photos: [
      { src: get('bag01-1.jpg'), alt: 'Green beetle crossbody standing upright, striped wing panels facing forward' },
      { src: get('bag01-2.jpg'), alt: 'Green beetle crossbody on its side, showing the head and shell profile' },
    ],
  }, 2),
  bag({
    slug: 'scarab-denim-messenger', name: 'Scarab-embroidered denim messenger', type: 'Messenger',
    panel: { src: get('bag04-1.jpg'), kind: 'photo', alt: 'Grey denim messenger bag with a winged scarab hand-embroidered on the front pocket' },
    specs: [['Outer', 'Denim and vinyl'], ['Closure', 'Zipper'], ['Strap', 'Self fabric (denim)'], ['Hardware', 'O-rings or D-rings'], ['Lining', 'Fabric'], ['Structure', 'Interfacing'], ['Edges', 'Turned and topstitched']],
    note: 'Scarab embroidered by hand.',
    photos: [
      { src: get('bag04-1.jpg'), alt: 'Denim messenger with hand-embroidered winged scarab on the front pocket' },
      { src: get('bag04-2.jpg'), alt: 'Inside of the denim messenger showing the lining and zip pocket', caption: 'Inside' },
    ],
  }, 3),
  bag({
    slug: 'leopard-doctor-duffel', name: 'Grey leopard tool duffel', type: 'Duffel',
    panel: { src: get('cut05.png'), kind: 'cut', alt: 'Grey leopard-print vinyl tool duffel with two handles' },
    specs: [['Outer', 'Vinyl'], ['Closure', 'Zipper'], ['Handles', 'Vinyl'], ['Lining', 'Unlined'], ['Edges', 'Turned and topstitched']],
    photos: [
      { src: get('bag05-1.jpg'), alt: 'Grey leopard-print tool duffel from the side' },
      { src: get('bag05-2.jpg'), alt: 'End view of the tool duffel showing the gusset', caption: 'End view' },
    ],
  }, 4),
  bag({
    slug: 'houndstooth-olive-duffel', name: 'Houndstooth and olive duffel', type: 'Duffel',
    panel: { src: get('cut06.png'), kind: 'cut', alt: 'Barrel duffel in houndstooth tweed with an olive leather base and leather handles' },
    specs: [['Outer', 'Tweed and leather'], ['Closure', 'Zipper'], ['Handles', 'Leather'], ['Lining', 'Fabric'], ['Structure', 'Leather'], ['Edges', 'Turned and topstitched']],
    photos: [
      { src: get('bag06-1.jpg'), alt: 'Houndstooth barrel duffel with olive leather base on a cutting table' },
      { src: get('bag06-2.jpg'), alt: 'Houndstooth duffel from another angle' },
    ],
  }, 5),
  bag({
    slug: 'black-dopp-kit', name: 'Black dopp kit', type: 'Pouch',
    panel: { src: get('cut07.png'), kind: 'cut', alt: 'Black leather zip-top dopp kit with an end loop' },
    specs: [['Outer', 'Leather'], ['Closure', 'Zipper'], ['End loop', 'Leather'], ['Lining', 'Unlined']],
    photos: [
      { src: get('bag07-1.jpg'), alt: 'Black leather dopp kit' },
      { src: get('bag07-2.jpg'), alt: 'Black dopp kit resting on its kraft-paper pattern pieces', caption: 'On its kraft-paper pattern' },
    ],
  }, 6),
  bag({
    slug: 'cognac-dome-pouch', name: 'Cognac and black dome pouch', type: 'Pouch',
    panel: { src: get('cut08.png'), kind: 'cut', alt: 'Dome-top zip pouch in cognac leather with a black leather centre stripe' },
    specs: [['Outer', 'Leather'], ['Closure', 'Zipper']],
    photos: [
      { src: get('bag08-1.jpg'), alt: 'Cognac and black leather dome pouch' },
      { src: get('bag08-2.jpg'), alt: 'Dome pouch from another angle' },
    ],
  }, 7),
  bag({
    slug: 'tweed-cognac-zip-pouch', name: 'Tweed and cognac zip pouch', type: 'Pouch',
    panel: { src: get('cut09.png'), kind: 'cut', alt: 'Zip pouch with a blue-flecked tweed top, cognac leather base and a tweed wrist loop' },
    specs: [['Outer', 'Tweed and leather'], ['Closure', 'Zipper'], ['Wrist loop', 'Self tweed']],
    photos: [
      { src: get('bag09-1.jpg'), alt: 'Tweed and cognac leather zip pouch' },
      { src: get('bag09-2.jpg'), alt: 'Tweed pouch from another angle' },
    ],
  }, 8),
  bag({
    slug: 'geometric-jacquard-crossbody', name: 'Geometric jacquard crossbody', type: 'Crossbody',
    panel: { src: get('cut11.png'), kind: 'cut', alt: 'Crossbody in black, grey and tan geometric jacquard with a brown leather strap and tassel zipper pulls' },
    specs: [['Outer', 'Upholstery fabric'], ['Closure', 'Zipper, tassel pulls'], ['Strap', 'Leather'], ['Lining', 'Fabric'], ['Edges', 'Turned and topstitched']],
    note: 'The body is one long strip of scrap fabric, to use up waste from other projects.',
    photos: [
      { src: get('bag11-1.jpg'), alt: 'Geometric jacquard crossbody with leather strap' },
      { src: get('bag11-2.jpg'), alt: 'Jacquard crossbody detail' },
    ],
  }, 9),
  bag({
    slug: 'folk-border-crossbody', name: 'Folk border-print crossbody', type: 'Crossbody',
    panel: { src: get('cut13.png'), kind: 'cut', alt: 'Crossbody pieced from black and white folk border-print upholstery fabric with a self-fabric strap' },
    specs: [['Outer', 'Upholstery fabric'], ['Closure', 'Zipper'], ['Strap', 'Self fabric'], ['Hardware', 'D-rings'], ['Lining', 'Fabric'], ['Edges', 'Turned and topstitched']],
    note: 'Made from upcycled materials.',
    photos: [{ src: get('bag13-1.jpg'), alt: 'Folk border-print crossbody' }],
  }, 10),
  bag({
    slug: 'wave-inlay-crossbody', name: 'Brown leather wave-inlay crossbody', type: 'Crossbody',
    panel: { src: get('cut15.png'), kind: 'cut', alt: 'Small dark brown leather crossbody with a tan wave-shaped inlay across the front' },
    specs: [['Outer', 'Leather'], ['Closure', 'Zipper'], ['Strap', 'Leather'], ['Hardware', 'O-rings or D-rings'], ['Lining', 'Fabric'], ['Edges', 'Turned and topstitched']],
    photos: [{ src: get('bag15-1.jpg'), alt: 'Brown leather crossbody with tan wave inlay' }],
  }, 11),
  bag({
    slug: 'serape-backpack', name: 'Serape-stripe backpack', type: 'Backpack',
    panel: { src: get('cut16.png'), kind: 'cut', alt: 'Drawstring backpack in serape-striped woven fabric with a navy base and self-fabric straps' },
    specs: [['Outer', 'Woven fabric and leather'], ['Closure', 'Drawstring'], ['Straps', 'Self fabric'], ['Lining', 'Fabric'], ['Structure', 'Leather']],
    photos: [{ src: get('bag16-1.jpg'), alt: 'Serape-stripe drawstring backpack' }],
  }, 12),
  bag({
    slug: 'houndstooth-cream-tote', name: 'Houndstooth and cream tote', type: 'Tote',
    panel: { src: get('bag19-1.jpg'), kind: 'photo', alt: 'Tote with a houndstooth tweed top band, cream leather body and cream leather handles' },
    specs: [['Outer', 'Tweed and leather'], ['Closure', 'Open top'], ['Handles', 'Leather'], ['Lining', 'Fabric'], ['Edges', 'Piping']],
    photos: [{ src: get('bag19-1.jpg'), alt: 'Houndstooth and cream leather tote held by its handles' }],
  }, 13),
  bag({
    slug: 'grey-bucket-totes', name: 'Grey bucket totes', type: 'Tote',
    panel: { src: get('cut20.png'), kind: 'cut', alt: 'Soft bucket tote in grey herringbone woven fabric with self-fabric handles' },
    specs: [['Outer', 'Woven fabric'], ['Closure', 'Open top'], ['Handles', 'Self fabric'], ['Lining', 'Unlined'], ['Edges', 'Turned and topstitched']],
    photos: [{ src: get('bag20-1.jpg'), alt: 'Grey woven bucket tote' }],
  }, 14),
  bag({
    slug: 'white-structured-tote', name: 'White structured tote', type: 'Tote',
    panel: { src: get('cut21.png'), kind: 'cut', alt: 'Structured tote in white textured vinyl with vinyl handles and a patterned lining' },
    specs: [['Outer', 'Vinyl'], ['Closure', 'Open top'], ['Handles', 'Self vinyl'], ['Lining', 'Fabric'], ['Structure', 'Vinyl'], ['Edges', 'Turned and topstitched']],
    photos: [{ src: get('bag21-1.jpg'), alt: 'White structured vinyl tote' }],
  }, 15),
  bag({
    slug: 'floral-yellow-tote', name: 'Floral tote, yellow handles', type: 'Tote',
    panel: { src: get('cut22.png'), kind: 'cut', alt: 'Tote in floral tree-print upholstery fabric with bright yellow vinyl handles running down the sides' },
    specs: [['Outer', 'Upholstery fabric'], ['Closure', 'Open top'], ['Handles', 'Vinyl'], ['Lining', 'Fabric'], ['Structure', 'Vinyl bottom'], ['Edges', 'Turned and topstitched']],
    photos: [{ src: get('bag22-1.jpg'), alt: 'Floral tote with yellow vinyl handles' }],
  }, 16),
  bag({
    slug: 'woven-tweed-tote', name: 'Woven tweed tote', type: 'Tote',
    panel: { src: get('cut24.png'), kind: 'cut', alt: 'Tote in open-weave brown and black tweed with self-fabric handles' },
    specs: [['Outer', 'Woven fabric'], ['Closure', 'Open top'], ['Handles', 'Self fabric'], ['Lining', 'Unlined'], ['Edges', 'Turned and topstitched']],
    photos: [{ src: get('bag24-1.jpg'), alt: 'Open-weave tweed tote' }],
  }, 17),
];

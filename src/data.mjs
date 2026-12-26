// All words, products, stores and photo slots. *word* is bold, ^word^ is the accent colour.
export const BRAND = 'Fålla', MAIL = 'hej@falla.example';

export const cats = [
  { id: 'outerwear', name: 'Outerwear', g: 'coat', line: 'Coats and jackets cut for wind first.' },
  { id: 'knitwear', name: 'Knitwear', g: 'knit', line: 'Ribs, cardigans and the wool under everything.' },
  { id: 'tailoring', name: 'Tailoring', g: 'blazer', line: 'Shirts, trousers and one very soft blazer.' },
  { id: 'accessories', name: 'Accessories', g: 'scarf', line: 'Small things that keep the big things warm.' },
];

const P = (id, name, kind, cat, g, price, colour, cloth, text, rank) => ({ id, img: id, name, kind, cat, g, price, colour, cloth, text, rank });
export const products = [
  P('holm', 'Holm', 'Wool coat', 'outerwear', 'coat', 5490, 'Peat', '680 g herringbone wool',
    'A short, boxy coat in a peat herringbone that looks black indoors and *green in the rain*. The sleeve is cut in one piece with the shoulder, so ^nothing pulls when you reach^.'),
  P('rut', 'Rut', 'Down jacket', 'outerwear', 'puffer', 4290, 'Falu red', 'Wool tweed over recycled down',
    'The red of every barn north of Kvarnholm, woven into a tweed and *quilted by hand-fed machine*. The sleeves are ^long on purpose^. Push them up or hide in them.'),
  P('dis', 'Dis', 'Ribbed beanie', 'accessories', 'beanie', 590, 'First frost', 'Undyed lambswool, 2×2 rib',
    'One size, one fold, *no dye at all*. The grey is simply the colour of the sheep. It takes ^forty minutes^ to knit and most of a winter to break in.'),
  P('kaj', 'Kaj', 'Overshirt', 'outerwear', 'overshirt', 2290, 'Harbour blue', 'Boiled wool, 420 g', 'Two chest pockets big enough for *mittens*. Works as a shirt until November and as ^a layer until May^.', 1),
  P('tove', 'Tove', 'Rib jumper', 'knitwear', 'knit', 1890, 'Oat', 'Lambswool, 5 gauge', 'A thick rib that *keeps its shape* because the hem is knitted twice and ^folded back on itself^.', 2),
  P('sund', 'Sund', 'Pleated trousers', 'tailoring', 'trousers', 1990, 'Charcoal', 'Wool twill, 310 g', 'Two pleats, a high waist and *room for a base layer*. Pressed once, they ^stay pressed^.', 3),
  P('brita', 'Brita', 'Soft blazer', 'tailoring', 'blazer', 3490, 'Ink', 'Wool jersey', 'No canvas, no padding, *no stiffness*. A blazer that ^folds into a tote^ and forgives you.', 4),
  P('nils', 'Nils', 'Oxford shirt', 'tailoring', 'shirt', 1290, 'Chalk', 'Organic cotton oxford', 'Cut long at the back so it *stays tucked on a bicycle*. The collar is ^soft enough to skip the iron^.', 5),
  P('ebba', 'Ebba', 'Scarf', 'accessories', 'scarf', 890, 'Lichen', 'Brushed lambswool', 'Two metres of *lichen yellow*. Visible from ^the far side of a frozen lake^.', 6),
  P('algot', 'Algot', 'Work trousers', 'tailoring', 'work', 1790, 'Bark', 'Cotton canvas, 380 g', 'Double knees and a hammer loop nobody at the office will ask about. *Repaired free, for life*, like ^everything with a hem^.', 7),
  P('maj', 'Maj', 'Cardigan', 'knitwear', 'cardigan', 2190, 'Moss', 'Lambswool and mohair', 'Horn buttons, deep pockets, *a little fuzz*. The one people ^steal from each other^.', 8),
  P('ivar', 'Ivar', 'Heavy tee', 'knitwear', 'tee', 690, 'Fog', 'Organic cotton, 260 g', 'A tee with *enough weight to hang straight*. The neck rib is ^sewn twice^, so it never goes wavy.', 9),
  P('siv', 'Siv', 'Tote', 'accessories', 'tote', 790, 'Sail', 'Offcut wool and canvas', 'Sewn from *what is left on the cutting table*. No two have ^the same lining^.', 10),
];

export const stores = [
  { id: 'kvarnholm', img: 'store-kvarnholm', n: '01', name: 'Kvarnholm', lat: 58.4, addr: 'Kvarngatan 4', since: 1962, hours: ['10 to 18', '10 to 16', '12 to 16'], mood: 'The first one',
    text: 'The old sheepfold, *still with its stone floor*. The cutting table stands in the middle of the shop, so you can ^watch your coat being made^ while you try on another.', services: ['Hemming while you wait', 'Made to measure', 'The mending bench'], rail: ['holm', 'kaj', 'tove'] },
  { id: 'stormvik', img: 'store-stormvik', n: '02', name: 'Stormvik', lat: 57.2, addr: 'Södra Kajen 11', since: 1979, hours: ['10 to 18', '10 to 17', 'Closed'], mood: 'The harbour shop',
    text: 'A former net loft on the quay. *The door is heavy because it has to be.* Come here for outerwear, and ^try it on outside^. We mean it.', services: ['Wind testing on the pier', 'Rewaxing', 'Hemming while you wait'], rail: ['rut', 'ebba', 'algot'] },
  { id: 'ljungsala', img: 'store-ljungsala', n: '03', name: 'Ljungsala', lat: 59.6, addr: 'Stora Torget 2', since: 1994, hours: ['10 to 19', '10 to 17', '11 to 16'], mood: 'The big one',
    text: 'Three floors in a retired bank. *Knitwear lives in the vault*, where it is always sixteen degrees. The fitting rooms still have ^the old teller windows^.', services: ['The knit vault', 'Tailor on Thursdays', 'Wardrobe hour'], rail: ['brita', 'sund', 'nils'] },
  { id: 'salto', img: 'store-salto', n: '04', name: 'Saltö', lat: 60.7, addr: 'Fyrvägen 1', since: 2003, hours: ['11 to 17', '11 to 15', 'Closed'], mood: 'The summer island',
    text: 'Open *when the ferry runs*. Two rooms, one rail, and ^a bench facing the sea^. Coffee is included, so is the weather.', services: ['Coffee, always', 'Repairs by ferry', 'Sample rail'], rail: ['ivar', 'siv', 'nils'] },
  { id: 'tallnas', img: 'store-tallnas', n: '05', name: 'Tallnäs', lat: 62.9, addr: 'Skogsgatan 18', since: 2011, hours: ['10 to 18', '10 to 15', 'Closed'], mood: 'The forest shop',
    text: 'Built from one winter\'s fallen pine. *The whole shop smells of it.* Our repairs from the north end up here, on ^the longest mending bench we own^.', services: ['The long mending bench', 'Second life rail', 'Darning evenings'], rail: ['maj', 'algot', 'dis'] },
  { id: 'isdal', img: 'store-isdal', n: '06', name: 'Isdal', lat: 66.1, addr: 'Norra Vägen 60', since: 2019, hours: ['11 to 16', '11 to 14', 'Closed'], mood: 'The cold one',
    text: 'A cold room at *minus eighteen degrees* sits behind the till. Put on the coat, ^walk in, and wait^. You will know in four minutes.', services: ['The cold room', 'Layering advice', 'Hemming while you wait'], rail: ['holm', 'dis', 'rut'] },
];

export const looks = [
  { img: 'look-1', name: 'First ferry', w: ['holm', 'tove', 'sund'], text: 'For 06.10, when only the *gulls* are dressed.' },
  { img: 'look-2', name: 'Barn red', w: ['rut', 'algot', 'dis'], text: 'Loud on top, *practical* from the waist down.' },
  { img: 'look-3', name: 'Bank holiday', w: ['brita', 'nils', 'sund'], text: 'The meeting could have been *a walk*.' },
  { img: 'look-4', name: 'Net loft', w: ['kaj', 'ivar', 'algot'], text: 'Rolled sleeves, *salt on the hem*.' },
  { img: 'look-5', name: 'Reading weather', w: ['maj', 'nils', 'sund'], text: 'For staying in, *seriously*.' },
  { img: 'look-6', name: 'Far shore', w: ['holm', 'ebba', 'algot'], text: 'One yellow line across *a white lake*.' },
  { img: 'look-7', name: 'Four minutes', w: ['rut', 'ebba', 'dis'], text: 'Tested in the Isdal *cold room*.' },
];

export const articles = [
  { id: 'cold-room', img: 'cold-door', date: '3 December', title: 'Four minutes at minus eighteen', lead: 'We built a freezer behind the till in Isdal. *Nobody has asked for a refund on a coat since.*',
    body: ['It began as a joke in a planning meeting. The carpenter had asked what the extra room at the back was for, and somebody said *it could be the weather*. Six months later it was.',
      'The room holds one person, one bench and a thermometer that has never read above minus seventeen. You borrow a coat, close the door and wait. ^The first minute tells you nothing.^ Everything feels warm for a minute.',
      'By the third minute you know where the wind gets in. People come out talking about their wrists. That is why *every cuff we make now has a second, inner rib*. A room taught us that, and so did the two hundred people who sat in it.',
      'We have thought about building one in the south. The honest answer is that Stormvik already has a pier.'], pull: 'By the third minute you know ^where the wind gets in^.' },
  { id: 'yellow', img: 'lichen', date: '18 November', title: 'How to dye something the colour of a rock', lead: 'The Ebba scarf took *eleven attempts*, one ruined pot and a very patient lichen.',
    body: ['Map lichen grows about *half a millimetre a year*, so picking it was never an option. We had to look at it instead.', 'The dyers photographed the same boulder outside Tallnäs in fog, frost, sun and rain. ^The colour was different every time^, which was helpful and also not.',
      'Attempt four was mustard. Attempt seven was a highlighter pen. Attempt eleven was held up against the boulder in a light drizzle, and *for a moment nobody could find it*. We stopped there.'], pull: 'For a moment ^nobody could find it^.' },
  { id: 'free-repairs', img: 'cards', date: '30 October', title: 'What we learned from 9,000 repairs', lead: 'Elbows go first. Then pockets. *Hems almost never do.*',
    body: ['Every repair gets a card: what broke, where, and how old the garment was. The box of cards in Tallnäs now holds *nine thousand of them*.', 'Elbows are the first to go, on the arm you lean on. Pockets come second, usually ^on the side where the phone lives^.',
      'We changed the pocket bag on three garments because of those cards, and moved one seam four millimetres. *Nobody noticed, which was the idea.*'], pull: 'We moved one seam *four millimetres*. ^Nobody noticed.^' },
  { id: 'the-flock', img: 'knapp', date: '12 October', title: 'Meet the flock at Norra Fållan', lead: 'Two hundred and twelve sheep, one dog, and *a surprisingly strict timetable*.',
    body: ['The flock moves uphill in June and comes back when it feels like it, which is *always the second week of September*.', 'The grey ones give the wool for the Dis beanie. It is never dyed, so ^each batch is slightly different^, and people who own two will tell you which winter each is from.',
      'The dog is called Knapp, which means button. *He has never lost one.*'], pull: 'The dog is called Knapp, which means *button*. ^He has never lost one.^' },
];

export const story = [
  { y: '1962', t: 'A sheepfold with a sewing machine', d: 'Ingrid Lindhamn buys a sheepfold in Kvarnholm for the sheep. *The sheep prefer the field.* She moves in a sewing machine instead and hems trousers for ^two kronor a leg^.' },
  { y: '1979', t: 'The coat goes to sea', d: 'The harbour crews at Stormvik order forty coats with *no buttons that catch in nets*. The Holm coat is drawn that week, and ^the pattern has changed twice since^.' },
  { y: '1994', t: 'A bank full of jumpers', d: 'Ljungsala\'s bank closes and leaves behind *a vault at sixteen degrees*. It turns out to be the best place in Sweden to keep ^lambswool^.' },
  { y: '2011', t: 'Repairs become free', d: 'Ingrid\'s grandchildren take over and make one decision before lunch: *anything with our hem gets mended free, for life*. It is still ^the best idea anyone has had here^.' },
  { y: '2019', t: 'The cold room opens', d: 'The sixth shop opens in Isdal, with *a freezer you can walk into*. We have no plans for a seventh. ^Six is a good number of keys.^' },
];

export const wool = [
  { t: 'It comes from close by', img: 'flock', d: 'Most of our wool is clipped at *Norra Fållan and nine farms like it*, all within a day of the mill. We know the farmers. ^Some of them know which sheep it was.^' },
  { t: 'It is washed in soft water', img: 'river', d: 'The river at Kvarnholm runs over granite, so the water is *almost free of lime*. The wool keeps its grease, and the grease ^keeps out the rain^.' },
  { t: 'It is woven slowly', img: 'loom', d: 'Our looms run at *a third of the usual speed*. The cloth comes out denser and softer, and ^it frays far less^ when it is cut.' },
  { t: 'It is hemmed by one person', img: 'hem', d: 'Every hem is folded, pressed and sewn by *the same pair of hands*. Look inside the left cuff. ^Those are their initials.^' },
];

export const steps = [
  { t: 'Draw', d: 'Every pattern starts at full size, *on paper, on the floor*.', time: '3 weeks' }, { t: 'Cut', d: 'Eight layers at a time, with *a knife older than the building*.', time: '20 min' },
  { t: 'Baste', d: 'White thread, long stitches. ^Everything is still allowed to change.^', time: '1 hour' }, { t: 'Sew', d: 'One person, one garment, *from first seam to last*.', time: '6 hours' },
  { t: 'Press', d: 'Steam, weight, patience. *The coat learns its shape here.*', time: '40 min' }, { t: 'Hem', d: 'The last thing we do, and ^the reason for the name^.', time: '25 min' },
];

export const repairs = [
  ['Hems and seams', 'Free, always', 'While you wait'], ['Elbows and knees', 'Free, always', '3 days'], ['Buttons and zips', 'Free, always', 'While you wait'],
  ['Relining a coat', '690 kr', '2 weeks'], ['Taking in or letting out', '390 kr', '1 week'], ['Something from another brand', 'Ask nicely', 'It depends'],
];

export const archive = [
  { img: 'a-hem', y: '1964', t: 'Trouser hem, no. 1', d: 'The first ticket ever written' }, { img: 'a-apron', y: '1971', t: 'The Kvarnholm apron', d: 'Later became the Siv tote' }, { img: 'a-coat', y: '1979', t: 'Holm coat, first cut', d: 'Forty made, eleven returned to us' },
  { img: 'a-jumper', y: '1983', t: 'Net loft jumper', d: 'Knitted for the harbour crew' }, { img: 'a-tags', y: '1994', t: 'Vault tags', d: 'Safe deposit keys, reused as swing tags' }, { img: 'a-blanket', y: '2003', t: 'Ferry blanket', d: 'One per passenger, opening day' },
  { img: 'a-card', y: '2011', t: 'Repair card 0001', d: 'Left elbow, blue Kaj' }, { img: 'a-mitten', y: '2019', t: 'Cold room mitten', d: 'The right one. We never found the left.' },
];

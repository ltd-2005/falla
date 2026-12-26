# The 50 photos: prompts and rules

All 50 photos were generated from these prompts with Gemini and are on the site. Keep the file for replacements: `npm run photos -- <folder> --mark` imports new ones and takes the Gemini star out of the corner. This file is written by `scripts/prompts.mjs` from the photo list in `src/photos.mjs` and from the frames measured on the built site.

## How to use it

1. Generate one batch in one sitting, with the same tool and the same settings, so its pictures belong together.
2. Copy the whole grey box. Every prompt is complete on its own.
3. Save each picture under the name above its prompt, for example `12-isdal-snow-shop.jpg`. The number is the prompt number. JPG, PNG and WebP all work, and the number can be left out.
4. Put them in a folder and run `npm run photos -- <folder>`. It crops each picture to its slot, makes the web sizes and never enlarges anything. Add `--trim` if a tool left a plain border.

## Batches

| Batch | Photos | What must match |
|---|---|---|
| 1. Norra Fållan, out of doors | 1 to 6 | The same high pasture, the same grey sheep and the same low dry-stone walls, in one damp autumn week. Overcast or dusk light only, never sun. |
| 2. The six shops at blue hour | 7 to 12 | Six different buildings, one photographer: the same blue hour, wet ground, warm light from inside and the same eye-level lens. Signs stay unreadable or out of frame. |
| 3. Garments on the peg: coats, knits and shirts | 13 to 20 | One garment per picture on the same rough lime-washed wall, hanging from the same black iron peg, with the same window light from the left. Same distance and same colour of wall in all eight. |
| 4. Garments on the bench: trousers and small things | 21 to 25 | The same worn pine bench against the same lime-washed wall as the batch before, with the same window light from the left. One garment per picture. |
| 5. The seven looks | 26 to 32 | Real clothes on real people, one long winter weekend by the sea and inland. The same muted grade in all seven. The garments must match the pictures in the two batches before. |
| 6. The workshop in Kvarnholm | 33 to 38 | One room: the same long pine table, black iron machines, grey stone wall and tall north window in every picture. |
| 7. Repairs and the cold room | 39 to 42 | The same close, quiet still-life style. Tallnäs is raw pine, Isdal is frosted steel. Both are shot at the end of a working day. |
| 8. The archive | 43 to 50 | Eight objects photographed for the same catalogue: the same dark linen cloth, the same single raking light from the upper left, the same height. |

## How the pictures are cropped

The same picture is reused in several frames: a card, a full-screen header, a square on phones, a wide strip in a list. Each prompt says how much its tightest crop keeps. Keep the subject in the middle half, slightly off centre, and let the outer parts be plain surroundings.

- Photo 1 fills the whole screen behind the footer. White text sits in its upper left and along the bottom.
- The six shop pictures (7 to 12) are full-screen headers. A phone shows only a tall slice from the middle.
- 31 pictures also appear in small pills in the moving text bands: 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14, 15, 16, 19, 21, 22, 23, 24, 34, 35, 36, 38, 39, 40, 41, 42, 43, 45, 47, 49, 50. None of them has people in it.

## People

8 of 50 pictures have a person: 26, 27, 28, 29, 31, 32, 33, 37. Always from behind, at a distance, or cropped at the shoulders. No faces, no blurred faces, nobody looking at the camera.

## Rules for the edges

- The picture fills the canvas to all four edges. No border, frame, rounded corners or bars.
- A prompt cannot remove the corner mark that some tools add. If one shows up, generate again or change tool, and don't save that file.
- Look at all four corners before you save.

# Batch 1: Norra Fållan, out of doors (photos 1 to 6)

The same high pasture, the same grey sheep and the same low dry-stone walls, in one damp autumn week. Overcast or dusk light only, never sun.

## 1. Sheep pasture and stone wall at dusk

`1-pasture-wall-at-dusk.jpg`, 16:10, ideally 2560 x 1600 or larger

```text
Photograph, aspect ratio 16:10, highest resolution available, ideally 2560 x 1600 pixels.
SUBJECT: A Swedish sheep pasture at dusk after rain. A low dry-stone wall runs from the lower left into the distance. A loose flock of pale grey sheep stands small in the middle distance. One faint warm glow from a barn window far away. Very dark picture: the upper left and the bottom quarter stay almost black and calm, because white text sits there.
COMPOSITION: The horizon sits about a third of the way down and tilts slightly with the hill. The nearest sheep and the bend of the wall sit just right of the middle, the rest scatter unevenly, one sheep apart from the others. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Low, damp northern light, muted moss, granite and near-black, thin mist, fine film grain, natural 35 mm lens.
CROPS: Shown as: full screen on a phone, full screen. The tightest crop keeps only the middle 28% of the width. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 2. Flock at Norra Fållan in fog

`2-grey-flock-in-fog.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: Eleven or so grey sheep in thick morning fog on a wet pasture, wool beaded with water. The front ones are sharp, the far ones only shapes.
COMPOSITION: Seen from knee height at an angle across the flock. The largest sheep stands a little left of the middle, looking out of the picture, two others overlap behind it and one is half hidden. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Low, damp northern light, muted moss, granite and near-black, thin mist, fine film grain, natural 35 mm lens.
CROPS: Shown as: small headline pill, wide strip, landscape. The widest crop keeps the middle 67% of the height. It also sits in a tiny pill beside the moving words "hemmed by hand" and "warm when wet", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 3. Wool drying by the river

`3-wool-drying-by-the-river.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: Washed grey and cream fleece hanging over a rough wooden rail beside a dark river running over granite. Water still drips from the wool.
COMPOSITION: The rail crosses the picture on a slant. The thickest fleece hangs just right of the middle, a smaller one has slipped down, and a wet basket stands crooked at its foot. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Low, damp northern light, muted moss, granite and near-black, thin mist, fine film grain, natural 35 mm lens.
CROPS: Shown as: wide strip, portrait, small headline pill. The tightest crop keeps only the middle 57% of the width. The widest crop keeps the middle 67% of the height. It also sits in a tiny pill beside the moving words "quiet in the woods", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 4. Knapp the dog on a hillside

`4-knapp-the-dog-on-a-hillside.jpg`, 3:2, ideally 2400 x 1600 or larger

```text
Photograph, aspect ratio 3:2, highest resolution available, ideally 2400 x 1600 pixels.
SUBJECT: A black and white Swedish herding dog standing on a windy hillside, coat blown to one side, looking away over the valley.
COMPOSITION: Taken from slightly below and behind the dog. The dog stands a little left of the middle, the slope falls to the right, with a leaning fence post off to one side. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Low, damp northern light, muted moss, granite and near-black, thin mist, fine film grain, natural 35 mm lens.
CROPS: Shown as: very wide strip, portrait, wide strip, square, small headline pill, landscape. The tightest crop keeps only the middle 49% of the width. The widest crop keeps the middle 59% of the height. It also sits in a tiny pill beside the moving words "one very good dog" and "one dog", where only the middle 65% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 5. The sheepfold in Kvarnholm, 1962

`5-the-old-sheepfold.jpg`, 16:10, ideally 2400 x 1500 or larger

```text
Photograph, aspect ratio 16:10, highest resolution available, ideally 2400 x 1500 pixels.
SUBJECT: A low old stone and timber sheepfold with a turf roof, as it might have looked in 1962. Desaturated colour like a faded print, but a clean photograph with no scratches and no paper edge. A bicycle leans against the wall and one door stands ajar.
COMPOSITION: Three-quarter view from the lane, the near corner of the building just right of the middle, the roofline sagging, long grass in front on one side only. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Low, damp northern light, muted moss, granite and near-black, thin mist, fine film grain, natural 35 mm lens.
CROPS: Shown as: small headline pill, wide strip, landscape. The tightest crop keeps only the middle 83% of the width. The widest crop keeps the middle 76% of the height. It also sits in a tiny pill beside the moving words "since 1962", where only the middle 70% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 6. Lichen on a boulder

`6-yellow-lichen-on-a-boulder.jpg`, 3:2, ideally 2400 x 1600 or larger

```text
Photograph, aspect ratio 3:2, highest resolution available, ideally 2400 x 1600 pixels.
SUBJECT: Bright yellow-green map lichen on a dark wet granite boulder in light drizzle, very close, every grain visible.
COMPOSITION: The surface is shot at a low slant so it falls out of focus to the upper right. One large irregular patch sits left of the middle, with small broken patches trailing away from it and a crack running across. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Low, damp northern light, muted moss, granite and near-black, thin mist, fine film grain, natural 35 mm lens.
CROPS: Shown as: portrait, very wide strip, wide strip, square, landscape, small headline pill. The tightest crop keeps only the middle 49% of the width. The widest crop keeps the middle 59% of the height. It also sits in a tiny pill beside the moving words "eleven attempts", where only the middle 65% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 2: The six shops at blue hour (photos 7 to 12)

Six different buildings, one photographer: the same blue hour, wet ground, warm light from inside and the same eye-level lens. Signs stay unreadable or out of frame.

## 7. Store front in Kvarnholm, the first one

`7-kvarnholm-stone-shop.jpg`, 4:3, ideally 2400 x 1800 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 2400 x 1800 pixels.
SUBJECT: A small clothing shop in an old stone sheepfold on a cobbled lane. Through one deep window a wool coat hangs and a long cutting table glows under a lamp.
COMPOSITION: Taken from across the lane at an angle. The lit window sits just left of the middle, the open door beside it, a bench and a wet crate stand unevenly along the wall. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Blue hour after rain, deep blue-black sky, warm lamplight from inside, wet reflections, fine film grain, natural 35 mm lens.
CROPS: Shown as: very wide strip, portrait, full screen, full screen on a phone, landscape, small headline pill. The tightest crop keeps only the middle 34% of the width. The widest crop keeps the middle 52% of the height. It also sits in a tiny pill beside the moving words "open today", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 8. Store front in Stormvik, the harbour shop

`8-stormvik-net-loft.jpg`, 4:3, ideally 2400 x 1800 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 2400 x 1800 pixels.
SUBJECT: A tarred black net loft on a harbour quay, turned into a clothing shop. A heavy plank door stands open, warm light falls on wet stone, ropes and a jacket hang inside.
COMPOSITION: Seen from the quay edge, looking along the building. The doorway sits just right of the middle, a coil of rope and a tilted bollard in front, dark water on one side. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Blue hour after rain, deep blue-black sky, warm lamplight from inside, wet reflections, fine film grain, natural 35 mm lens.
CROPS: Shown as: small headline pill, very wide strip, portrait, full screen, full screen on a phone, landscape. The tightest crop keeps only the middle 34% of the width. The widest crop keeps the middle 52% of the height. It also sits in a tiny pill beside the moving words "six shops" and "come in from the wind", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 9. Store front in Ljungsala, the big one

`9-ljungsala-old-bank.jpg`, 4:3, ideally 2400 x 1800 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 2400 x 1800 pixels.
SUBJECT: A retired stone bank building on a town square, now a clothing shop on three floors. Tall windows lit unevenly, a few jumpers visible inside, a tram wire overhead.
COMPOSITION: Taken from the corner of the square, looking up slightly, so the facade runs away to the left. The entrance sits a little right of the middle, only some of the windows are lit. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Blue hour after rain, deep blue-black sky, warm lamplight from inside, wet reflections, fine film grain, natural 35 mm lens.
CROPS: Shown as: full screen, full screen on a phone, very wide strip, portrait, landscape. The tightest crop keeps only the middle 34% of the width. The widest crop keeps the middle 52% of the height. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 10. Store front in Saltö, the summer island

`10-salto-island-boathouse.jpg`, 4:3, ideally 2400 x 1800 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 2400 x 1800 pixels.
SUBJECT: A tiny weathered boathouse shop on a bare granite island, one lamp on, a single clothes rail with a few pale shirts visible through the open door, the sea behind.
COMPOSITION: From the rocks below at an angle. The door sits just left of the middle, a bench facing the sea stands crooked to the right, the horizon is off level with the roof. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Blue hour after rain, deep blue-black sky, warm lamplight from inside, wet reflections, fine film grain, natural 35 mm lens.
CROPS: Shown as: very wide strip, portrait, full screen, full screen on a phone, landscape, small headline pill. The tightest crop keeps only the middle 34% of the width. The widest crop keeps the middle 52% of the height. It also sits in a tiny pill beside the moving words "kettle on", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 11. Store front in Tallnäs, the forest shop

`11-tallnas-pine-shop.jpg`, 4:3, ideally 2400 x 1800 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 2400 x 1800 pixels.
SUBJECT: A new shop built of raw pine at the edge of a dark spruce forest. A long workbench and folded work trousers show through a wide window. Sawdust and pine needles on the wet ground.
COMPOSITION: Three-quarter view between two tree trunks, one much closer than the other. The window glows just right of the middle, a stack of planks leans on the wall. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Blue hour after rain, deep blue-black sky, warm lamplight from inside, wet reflections, fine film grain, natural 35 mm lens.
CROPS: Shown as: very wide strip, portrait, full screen, full screen on a phone, landscape, small headline pill. The tightest crop keeps only the middle 34% of the width. The widest crop keeps the middle 52% of the height. It also sits in a tiny pill beside the moving words "mind the step", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 12. Store front in Isdal, the cold one

`12-isdal-snow-shop.jpg`, 4:3, ideally 2400 x 1800 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 2400 x 1800 pixels.
SUBJECT: A low red-painted wooden shop in deep snow in the far north, frost on the glass, warm light inside, a red down jacket hanging near the window.
COMPOSITION: From the snowy road at an angle. The door sits just left of the middle with a trodden, uneven path leading to it, a snow shovel leans to one side and a drift covers half of one window. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Blue hour after rain, deep blue-black sky, warm lamplight from inside, wet reflections, fine film grain, natural 35 mm lens.
CROPS: Shown as: full screen, full screen on a phone, very wide strip, portrait, landscape. The tightest crop keeps only the middle 34% of the width. The widest crop keeps the middle 52% of the height. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 3: Garments on the peg: coats, knits and shirts (photos 13 to 20)

One garment per picture on the same rough lime-washed wall, hanging from the same black iron peg, with the same window light from the left. Same distance and same colour of wall in all eight.

## 13. Holm, wool coat in peat

`13-holm-wool-coat-peat.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A short boxy wool coat in very dark peat-brown herringbone, hanging open from an iron peg.
COMPOSITION: The coat hangs a little right of the middle and is turned about twenty degrees, one sleeve forward, the hem uneven, one front edge folded back. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: square, portrait, small headline pill. The tightest crop keeps only the middle 93% of the width. The widest crop keeps the middle 80% of the height. It also sits in a tiny pill beside the moving words "first ferry", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 14. Rut, down jacket in falu red

`14-rut-down-jacket-falu-red.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A quilted down jacket in deep barn-red wool tweed with extra long sleeves, half zipped, hanging from an iron peg.
COMPOSITION: Seen slightly from the left. The jacket sits just left of the middle, one sleeve pushed up, the collar fallen to one side. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill. It also sits in a tiny pill beside the moving words "mended for free" and "barn red" and "zips", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 15. Kaj, overshirt in harbour blue

`15-kaj-overshirt-harbour-blue.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A boiled wool overshirt in muted harbour blue with two large chest pockets, one holding a pair of grey mittens.
COMPOSITION: The overshirt hangs just right of the middle at an angle, the mitten pocket near the centre of the picture, two buttons done up and the rest open. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill, tall sliver. The tightest crop keeps only the middle 76% of the width. It also sits in a tiny pill beside the moving words "pockets for mittens" and "net loft", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 16. Tove, rib jumper in oat

`16-tove-rib-jumper-oat.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A thick ribbed lambswool jumper in undyed oat, the hem folded back on itself.
COMPOSITION: The jumper is slung over the peg by one shoulder, its weight pulling to the left of the middle, one sleeve hanging lower than the other, the rib running diagonally. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill, tall sliver. The tightest crop keeps only the middle 76% of the width. It also sits in a tiny pill beside the moving words "worn in all weather" and "slow looms", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 17. Brita, soft blazer in ink

`17-brita-soft-blazer-ink.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: An unlined soft blazer in blue-black wool jersey, visibly without padding, creasing where it hangs.
COMPOSITION: Turned a quarter away from the camera, just left of the middle, the lapel falling open towards the light and one pocket flap tucked in. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, tall sliver. The tightest crop keeps only the middle 76% of the width. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 18. Nils, oxford shirt in chalk

`18-nils-oxford-shirt-chalk.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A chalk-white organic cotton oxford shirt, long at the back, softly wrinkled and not ironed.
COMPOSITION: The shirt hangs right of the middle and swings a little to one side, one cuff unbuttoned and turned back, the long back hem showing below the front. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, tall sliver. The tightest crop keeps only the middle 76% of the width. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 19. Maj, cardigan in moss

`19-maj-cardigan-moss.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A slightly fuzzy moss-green cardigan in lambswool and mohair, with horn buttons and deep pockets.
COMPOSITION: The cardigan hangs just left of the middle with the horn buttons running off the centre line, one pocket sagging as if something was just taken out of it. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, tall sliver, small headline pill. The tightest crop keeps only the middle 76% of the width. It also sits in a tiny pill beside the moving words "buttons", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 20. Ivar, heavy tee in fog

`20-ivar-heavy-tee-fog.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A heavy cotton T-shirt in pale fog grey, thick enough to hang straight, with a double-sewn neck rib.
COMPOSITION: Seen from slightly below and to the right. The tee sits just right of the middle, one sleeve folded up, a soft crease running across the chest. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, tall sliver. The tightest crop keeps only the middle 76% of the width. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 4: Garments on the bench: trousers and small things (photos 21 to 25)

The same worn pine bench against the same lime-washed wall as the batch before, with the same window light from the left. One garment per picture.

## 21. Sund, pleated trousers in charcoal

`21-sund-pleated-trousers-charcoal.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: High-waisted charcoal wool trousers with two pleats, draped over the back of a plain wooden chair that stands on the bench.
COMPOSITION: The chair is turned away at an angle, left of the middle, the pleats near the centre of the picture, one leg hanging longer than the other. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, worn pine, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill, tall sliver. The tightest crop keeps only the middle 76% of the width. It also sits in a tiny pill beside the moving words "room for a base layer", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 22. Algot, work trousers in bark

`22-algot-work-trousers-bark.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: Work trousers in bark-brown cotton canvas with double knees and a hammer loop, one knee visibly mended with small neat stitches.
COMPOSITION: The trousers lie over the edge of the bench on a slant, the mended knee just right of the middle, a pencil and a loose thread beside them. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, worn pine, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: square, tall sliver, portrait, small headline pill. The tightest crop keeps only the middle 63% of the width. The widest crop keeps the middle 80% of the height. It also sits in a tiny pill beside the moving words "pockets", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 23. Dis, ribbed beanie in first frost

`23-dis-ribbed-beanie-first-frost.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A chunky ribbed beanie in undyed pale grey lambswool, sitting on a rough wooden block, with a few loose fibres catching the light.
COMPOSITION: Close, from slightly above. The beanie sits just left of the middle and leans to one side, its fold uneven, a ball of the same yarn half out of the picture. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, worn pine, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill. It also sits in a tiny pill beside the moving words "no dye at all", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 24. Ebba, scarf in lichen

`24-ebba-scarf-lichen.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A long brushed lambswool scarf in bright lichen yellow, the only strong colour in the picture, thrown over the bench so that one end trails to the floor.
COMPOSITION: The heap of scarf sits just right of the middle with the trailing end falling to the lower left, the folds loose and uneven. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, worn pine, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill, tall sliver. The tightest crop keeps only the middle 76% of the width. It also sits in a tiny pill beside the moving words "made in Kvarnholm" and "far shore", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 25. Siv, tote in sail

`25-siv-tote-sail.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A sail-white tote sewn from wool and canvas offcuts, each panel a slightly different white, a loaf of bread and a rolled newspaper without readable text sticking out.
COMPOSITION: The tote leans against the wall just left of the middle, one handle up and one fallen, slumping to the right. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Soft window light from the left, worn pine, chalky warm grey wall, true cloth texture, gentle real shadow, fine film grain, 50 mm lens.
CROPS: Shown as: square, portrait, tall sliver. The tightest crop keeps only the middle 76% of the width. The widest crop keeps the middle 80% of the height. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 5: The seven looks (photos 26 to 32)

Real clothes on real people, one long winter weekend by the sea and inland. The same muted grade in all seven. The garments must match the pictures in the two batches before.

## 26. Look: First ferry

`26-first-ferry-coat-from-behind.jpg`, 3:4, ideally 1440 x 1920 or larger, with a person

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: A person seen from behind at the rail of a small ferry at dawn, in a short dark peat-brown herringbone coat, an oat ribbed jumper showing at the neck and charcoal pleated trousers. Gulls far off.
COMPOSITION: The person stands just right of the middle, weight on one leg, the rail running away on a slant, the coat blown to the left. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: One person, from behind. No face.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 27. Look: Barn red

`27-barn-red-jacket-by-the-barn.jpg`, 3:4, ideally 1440 x 1920 or larger, with a person

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: A person walking away past an old barn, in a deep red quilted tweed down jacket, bark-brown work trousers and a pale grey ribbed beanie, carrying a bucket.
COMPOSITION: From behind and slightly to the side. The person is mid-step, just left of the middle, the barn wall cutting in at an angle on one side only. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: One person, from behind. No face.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 28. Look: Bank holiday

`28-bank-holiday-walk-from-behind.jpg`, 3:4, ideally 1440 x 1920 or larger, with a person

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: Two people walking side by side but not in step along an empty town street, seen from behind. The nearer one wears a soft blue-black blazer, a chalk-white shirt with the long hem showing, and charcoal pleated trousers.
COMPOSITION: The nearer person is just right of the middle and much larger, the other is further ahead and partly cut by the edge, the street bends away. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: Two people, from behind. No faces.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 29. Look: Net loft

`29-net-loft-rolled-sleeves.jpg`, 3:4, ideally 1440 x 1920 or larger, with a person

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: A person mending a fishing net in a dim loft, cropped from the shoulders to the knees, in a harbour-blue wool overshirt with rolled sleeves over a fog-grey heavy tee and bark-brown work trousers.
COMPOSITION: From the side at a slight angle, the hands and rolled sleeves just left of the middle, the net falling in loose uneven folds. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: One person, cropped at the shoulders. No face.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 30. Look: Reading weather

`30-reading-weather-on-a-chair.jpg`, 3:4, ideally 1440 x 1920 or larger

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: The outfit without a person: a moss-green cardigan and a chalk-white shirt thrown over an armchair by a rainy window, charcoal trousers over the arm, an open book face down on the seat and a half-drunk cup of coffee.
COMPOSITION: The chair is turned away from the window, just right of the middle, the cardigan sliding off one side. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 31. Look: Far shore

`31-far-shore-yellow-scarf.jpg`, 3:4, ideally 1440 x 1920 or larger, with a person

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: A person crossing a frozen white lake, seen from behind at some distance, in a dark peat-brown coat and brown work trousers, a long lichen-yellow scarf streaming to one side.
COMPOSITION: The person is just left of the middle and fills about half the height, footprints wander in from the lower right, the far shore is a slightly tilted dark line. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: One person at a distance, from behind. No face.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 32. Look: Four minutes

`32-four-minutes-in-the-cold-room.jpg`, 3:4, ideally 1440 x 1920 or larger, with a person

```text
Photograph, aspect ratio 3:4, highest resolution available, ideally 1440 x 1920 pixels.
SUBJECT: A person sitting on a bench in a frosted steel cold room, seen from behind over the shoulder, in a deep red quilted jacket, a lichen-yellow scarf and a pale grey beanie. Breath hangs in the air.
COMPOSITION: The person sits just right of the middle, leaning forward, the bench running away at an angle, frost thicker on one wall. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: One person, from behind. No face.
LIGHT AND LOOK: Cold overcast daylight, muted colour with one strong tone per picture, wind in the cloth, fine film grain, natural 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 6: The workshop in Kvarnholm (photos 33 to 38)

One room: the same long pine table, black iron machines, grey stone wall and tall north window in every picture.

## 33. Ingrid at the sewing machine, from behind

`33-sewing-machine-from-behind.jpg`, 4:5, ideally 1600 x 2000 or larger, with a person

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: An older woman at a black iron sewing machine by a tall window, seen from behind, grey hair pinned up, a dark coat half sewn under the needle.
COMPOSITION: From behind her left shoulder. She sits just right of the middle, bent to one side, the machine and its lamp further left, cloth falling off the table. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: One person, from behind. No face.
LIGHT AND LOOK: North window light with deep shadows, dark room, warm wood, chalk and thread as the brightest things, fine film grain, 50 mm lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 34. Old thread spools on a shelf

`34-old-thread-spools.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: Old wooden thread spools on a rough shelf in deep red, black, chalk and one lichen yellow, some almost empty, one lying on its side with its thread hanging down.
COMPOSITION: Taken along the shelf at a sharp angle so it falls out of focus. The fallen red spool sits just left of the middle, the others stand in uneven clumps with a gap. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: North window light with deep shadows, dark room, warm wood, chalk and thread as the brightest things, fine film grain, 50 mm lens.
CROPS: Shown as: small headline pill, portrait. It also sits in a tiny pill beside the moving words "nineteen sixty two" and "sew", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 35. The cutting table seen from above

`35-cutting-table-from-above.jpg`, 16:10, ideally 2400 x 1500 or larger

```text
Photograph, aspect ratio 16:10, highest resolution available, ideally 2400 x 1500 pixels.
SUBJECT: A long wooden cutting table from above, with dark wool cloth, paper pattern pieces, chalk lines and a pair of large old shears.
COMPOSITION: The camera is high but not straight above, and the table crosses the picture on a slant. The open shears lie just right of the middle, a pattern piece hangs over the edge, chalk dust to one side. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: North window light with deep shadows, dark room, warm wood, chalk and thread as the brightest things, fine film grain, 50 mm lens.
CROPS: Shown as: wide strip, small headline pill, landscape. The tightest crop keeps only the middle 83% of the width. The widest crop keeps the middle 76% of the height. It also sits in a tiny pill beside the moving words "draw", where only the middle 70% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 36. Basting stitches close up

`36-white-basting-stitches.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: Long loose white basting stitches in dark grey wool, very close, a needle still in the cloth with its thread curling away.
COMPOSITION: The line of stitches runs diagonally from the lower left. The needle sits just right of the middle, the stitches are uneven in length and one has come loose. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: North window light with deep shadows, dark room, warm wood, chalk and thread as the brightest things, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill. It also sits in a tiny pill beside the moving words "cut", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 37. Hands folding a hem

`37-hands-folding-a-hem.jpg`, 4:5, ideally 1600 x 2000 or larger, with a person

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: Two working hands folding the hem of a dark wool coat, a thimble on one finger, pins held in the cloth.
COMPOSITION: Close, from the side. One hand leads and the other follows, both just left of the middle, the hem running off to the upper right. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: Hands and forearms only.
LIGHT AND LOOK: North window light with deep shadows, dark room, warm wood, chalk and thread as the brightest things, fine film grain, 50 mm lens.
CROPS: Shown as: wide strip, portrait. The widest crop keeps the middle 40% of the height. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 38. Loom with grey warp threads

`38-loom-with-grey-warp.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: An old wooden loom with hundreds of grey warp threads catching the window light, a hand-worn shuttle resting on the half-woven cloth.
COMPOSITION: Taken from one corner of the loom so the threads fan out unevenly. The shuttle sits just right of the middle, one thread hangs slack. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: North window light with deep shadows, dark room, warm wood, chalk and thread as the brightest things, fine film grain, 50 mm lens.
CROPS: Shown as: wide strip, square, small headline pill. The tightest crop keeps only the middle 75% of the width. The widest crop keeps the middle 67% of the height. It also sits in a tiny pill beside the moving words "soft water" and "baste", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 7: Repairs and the cold room (photos 39 to 42)

The same close, quiet still-life style. Tallnäs is raw pine, Isdal is frosted steel. Both are shot at the end of a working day.

## 39. The cold room door in Isdal

`39-frosted-cold-room-door.jpg`, 3:2, ideally 2400 x 1600 or larger

```text
Photograph, aspect ratio 3:2, highest resolution available, ideally 2400 x 1600 pixels.
SUBJECT: A heavy insulated steel door standing ajar behind a shop counter, frost creeping over its edge, cold blue air rolling out over a dark wooden floor.
COMPOSITION: Seen from the side of the counter. The big handle sits just left of the middle, the door opens towards the right, a wool coat hangs over the counter. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One warm lamp against cool daylight, dark surroundings, honest wear on everything, fine film grain, 50 mm lens.
CROPS: Shown as: square, wide strip, very wide strip, portrait, landscape, small headline pill. The tightest crop keeps only the middle 49% of the width. The widest crop keeps the middle 59% of the height. It also sits in a tiny pill beside the moving words "four minutes", where only the middle 65% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 40. Box of repair cards

`40-box-of-repair-cards.jpg`, 3:2, ideally 2400 x 1600 or larger

```text
Photograph, aspect ratio 3:2, highest resolution available, ideally 2400 x 1600 pixels.
SUBJECT: A long worn wooden box packed with old paper cards, some with a scrap of cloth pinned to them. The handwriting is only faint marks and cannot be read.
COMPOSITION: From above one corner. The box crosses the picture on a slant, one card pulled up just right of the middle, two more lying loose beside the box. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One warm lamp against cool daylight, dark surroundings, honest wear on everything, fine film grain, 50 mm lens.
CROPS: Shown as: wide strip, square, very wide strip, portrait, landscape, small headline pill. The tightest crop keeps only the middle 49% of the width. The widest crop keeps the middle 59% of the height. It also sits in a tiny pill beside the moving words "nine thousand cards", where only the middle 65% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 41. Mending bench in Tallnäs

`41-mending-bench-under-a-lamp.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: A long raw pine mending bench in the evening, one lamp on, with a brown canvas garment, a darning mushroom, small scissors and tangled threads.
COMPOSITION: Looking along the bench from one end. The lit garment lies just left of the middle, the tools lie where they were dropped and the far end fades into the dark. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One warm lamp against cool daylight, dark surroundings, honest wear on everything, fine film grain, 50 mm lens.
CROPS: Shown as: portrait, small headline pill. The tightest crop keeps only the middle 56% of the width. It also sits in a tiny pill beside the moving words "press", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 42. Darned elbow close up

`42-darned-elbow-close-up.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: The elbow of a deep red wool jumper darned in lichen-yellow thread, very close, the weave of the darn slightly irregular.
COMPOSITION: The sleeve is bent and lies at an angle. The darn sits just right of the middle and is not square, a loose yellow end sticks out. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One warm lamp against cool daylight, dark surroundings, honest wear on everything, fine film grain, 50 mm lens.
CROPS: Shown as: small headline pill, portrait. The tightest crop keeps only the middle 56% of the width. It also sits in a tiny pill beside the moving words "free repairs" and "elbows", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

# Batch 8: The archive (photos 43 to 50)

Eight objects photographed for the same catalogue: the same dark linen cloth, the same single raking light from the upper left, the same height.

## 43. Archive: Trouser hem, no. 1, 1964

`43-trouser-hem-no-1.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: The cut-off hem of an old grey wool trouser leg with even hand stitching and a small blank paper ticket tied to it with string.
COMPOSITION: The hem lies on a slant just left of the middle, the ticket flipped half over to the right. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: portrait, small headline pill. It also sits in a tiny pill beside the moving words "two kronor a leg", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 44. Archive: The Kvarnholm apron, 1971

`44-kvarnholm-canvas-apron.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: A heavy canvas work apron, folded once, with chalk marks, a frayed pocket and long ties.
COMPOSITION: The apron lies turned on the cloth, its pocket just right of the middle, one tie looping out of the fold and the other tucked under. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: landscape. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 45. Archive: Holm coat, first cut, 1979

`45-first-holm-coat.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A worn short dark wool work coat from the seventies, laid down with one side open to show a mended lining. No visible buttons.
COMPOSITION: The coat lies at an angle just right of the middle, one arm folded across, the other reaching out of the picture. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: portrait, small headline pill. It also sits in a tiny pill beside the moving words "forty made", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 46. Archive: Net loft jumper, 1983

`46-net-loft-jumper.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A heavy hand-knitted fisherman's jumper in faded red, folded roughly, with darned cuffs and a few pulled threads.
COMPOSITION: The jumper lies just left of the middle and is turned, one cuff pulled out towards the lower right. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 47. Archive: Vault tags, 1994

`47-vault-key-tags.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: A handful of old brass safe-deposit keys with loops of black thread, reused as clothing tags, dull and scratched, the numbers worn away.
COMPOSITION: The keys lie scattered as if just dropped, the heaviest clump just right of the middle, one key far from the rest. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: landscape, small headline pill. It also sits in a tiny pill beside the moving words "please do touch" and "still counting", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 48. Archive: Ferry blanket, 2003

`48-ferry-blanket.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: A thick wool travel blanket in faded lichen yellow with a dark edge, folded loosely, salt marks on one corner.
COMPOSITION: The blanket is stacked crooked, just left of the middle, one corner turned back to show the reverse. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: portrait. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 49. Archive: Repair card 0001, 2011

`49-first-repair-card.jpg`, 4:5, ideally 1600 x 2000 or larger

```text
Photograph, aspect ratio 4:5, highest resolution available, ideally 1600 x 2000 pixels.
SUBJECT: One yellowed repair card with a scrap of blue wool pinned to it, a rust mark from the pin, and faint pencil marks that cannot be read.
COMPOSITION: The card lies tilted just right of the middle, one corner bent up and throwing a shadow, a loose pin beside it. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: portrait, small headline pill. It also sits in a tiny pill beside the moving words "box fourteen", where only the middle 35% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

## 50. Archive: Cold room mitten, 2019

`50-one-cold-room-mitten.jpg`, 4:3, ideally 1920 x 1440 or larger

```text
Photograph, aspect ratio 4:3, highest resolution available, ideally 1920 x 1440 pixels.
SUBJECT: A single thick grey wool mitten, slightly felted, a few ice crystals still melting on the wool.
COMPOSITION: The mitten lies on a slant just left of the middle, thumb out, with the empty half of the picture on the right. Off-axis view, uneven grouping, nothing exactly centred or mirrored, one or two small real-life imperfections.
PEOPLE: none.
LIGHT AND LOOK: One raking light from the upper left, dark charcoal linen, deep soft shadow, faded natural colours, fine film grain, 60 mm macro lens.
CROPS: Shown as: landscape, small headline pill. It also sits in a tiny pill beside the moving words "the right mitten", where only the middle 58% of the height is left, so the middle band needs one bold, simple shape and no people. Keep everything that matters inside the middle half of the frame, slightly off centre.
EDGE TO EDGE: the scene fills the canvas to all four edges, with no border, frame, bars or corner mark.
AVOID: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect look, faces, blurred faces, anyone looking at the camera, readable text, logos, labels, blue sky, sunshine, oversaturated colour, blurred drop shadows, plastic-looking cloth, extra fingers, any white or coloured border, frame, mat, rounded corners, letterbox bars, vignette box, watermark, sparkle or text in a corner, a photo of a printed or framed picture.
```

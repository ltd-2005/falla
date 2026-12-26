// Prepares the three garment models: node scripts/models.mjs <source-folder> <coat-texture>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, quantize, join, textureCompress, normals } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
const [src, coatTex] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await MeshoptSimplifier.ready;
const list = [
  ['coat', '216b5f7332b5475099c930c29acf9f37', 1],
  ['jacket', 'ca50a464389b4ea8aa4c748bd43ec480', 0.5],
  ['beanie', 'ff6dc83c818c4e2aa722cb89e6ada577', 1],
];
for (const [name, id, ratio] of list) {
  const doc = await io.read(`${src}/${id}.glb`);
  if (name === 'coat') doc.getRoot().listTextures()[0].setImage(fs.readFileSync(coatTex)).setMimeType('image/webp');
  const steps = [dedup(), weld()];
  if (ratio < 1) steps.push(simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.0008 }));
  steps.push(prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 88 }), quantize({ quantizePosition: 16, quantizeNormal: 10, quantizeTexcoord: 14 }));
  await doc.transform(...steps);
  await io.write(`public/models/${name}.glb`, doc);
  console.log(name, fs.statSync(`public/models/${name}.glb`).size);
}

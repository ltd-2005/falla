// Packs the garment models for the web: full copies, and lighter ones (textures 1024 px) for phones and slow links.
// node scripts/pack-models.mjs <folder with coat.glb, jacket.glb, beanie.glb>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { meshopt, textureCompress, dequantize } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; const from = process.argv[2];
for (const n of ['coat', 'jacket', 'beanie']) for (const lite of [false, true]) {
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }), doc = await io.read(`${from}/${n}.glb`);
  if (lite) await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 82, resize: [1024, 1024] }));
  await doc.transform(dequantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' })); const f = `public/models/${n}${lite ? '-lite' : ''}.glb`; await io.write(f, doc); console.log(f, Math.round(fs.statSync(f).size / 1024), 'KB');
}

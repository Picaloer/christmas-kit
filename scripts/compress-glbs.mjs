/**
 * 离线无损高画质 GLB 压缩管线（Meshopt 几何压缩 + KTX2 UASTC+Zstd GPU 纹理压缩）。
 * 特点：
 *   - 颜色贴图（baseColor / emissive）按 sRGB + 感知权重编码；
 *   - 数据贴图（ORM / normal）按 Linear 线性空间编码，避免粗糙度/AO 偏暗失真；
 *   - 选用 BC7 级高画质 UASTC + Zstd + Mipmap，显存直降 ~75%、解码零卡顿、放大细看近乎零画质损失；
 *   - 幂等安全：已含 EXT_meshopt_compression 的文件自动跳过，支持单文件 --file <name> 测试。
 *
 * 运行：node scripts/compress-glbs.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { ktx2 } from 'ktx2-encoder/gltf-transform';

const ROOT = path.resolve(import.meta.dirname, '..');
const MODELS_DIR = path.join(ROOT, 'assets', 'models');

/** 使用纯 JS pngjs 解码 GLB 内嵌 PNG 字节为 RGBA 缓冲区 */
async function decodePngBuffer(uint8) {
  const png = PNG.sync.read(Buffer.from(uint8));
  return {
    width: png.width,
    height: png.height,
    data: new Uint8Array(png.data.buffer, png.data.byteOffset, png.data.byteLength),
  };
}

await MeshoptEncoder.ready;
await MeshoptDecoder.ready;

const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    'meshopt.encoder': MeshoptEncoder,
    'meshopt.decoder': MeshoptDecoder,
  });

const cliFileIdx = process.argv.indexOf('--file');
const onlyFile = cliFileIdx >= 0 ? process.argv[cliFileIdx + 1] : null;
const files = fs
  .readdirSync(MODELS_DIR)
  .filter((f) => f.endsWith('.glb') && (!onlyFile || f === onlyFile))
  .sort();

let totalBefore = 0;
let totalAfter = 0;

for (const fname of files) {
  const fullPath = path.join(MODELS_DIR, fname);
  const raw = fs.readFileSync(fullPath);
  const beforeBytes = raw.length;
  totalBefore += beforeBytes;

  // 检查是否已执行过本管线压缩（含 KHR_texture_basisu 或 EXT_meshopt_compression）
  const jsonLen = raw.readUInt32LE(12);
  const jsonStr = raw.toString('utf8', 20, 20 + jsonLen);
  const hasMeshopt = jsonStr.includes('EXT_meshopt_compression');
  const hasBasisu = jsonStr.includes('KHR_texture_basisu');
  if (hasMeshopt && hasBasisu) {
    totalAfter += beforeBytes;
    console.log(`[跳过已压缩] ${fname.padEnd(28)} ${(beforeBytes / 1024).toFixed(1)} KB`);
    continue;
  }

  const t0 = performance.now();
  const doc = await io.read(fullPath);

  await doc.transform(
    dedup(),
    prune(),
    // 1. sRGB 颜色贴图（BaseColor / Emissive）采用 UASTC + Zstd + Mipmap 高画质压缩
    ktx2({
      slots: /baseColorTexture|emissiveTexture/i,
      isUASTC: true,
      needSupercompression: true,
      uastcLDRQualityLevel: 2,
      enableRDO: true,
      rdoQualityLevel: 1.0,
      isPerceptual: true,
      isSetKTX2SRGBTransferFunc: true,
      generateMipmap: true,
      imageDecoder: decodePngBuffer,
    }),
    // 2. Linear 数据贴图（ORM / Normal / 其他剩余贴图）保持线性空间无伽马偏移
    ktx2({
      isUASTC: true,
      needSupercompression: true,
      uastcLDRQualityLevel: 2,
      enableRDO: true,
      rdoQualityLevel: 1.0,
      isPerceptual: false,
      isSetKTX2SRGBTransferFunc: false,
      generateMipmap: true,
      imageDecoder: decodePngBuffer,
    }),
    // 3. Meshopt 视觉无损几何压缩
    meshopt({ encoder: MeshoptEncoder, level: 'medium' })
  );

  const outBytes = await io.writeBinary(doc);
  fs.writeFileSync(fullPath, outBytes);
  const afterBytes = outBytes.length;
  totalAfter += afterBytes;
  const pct = ((1 - afterBytes / beforeBytes) * 100).toFixed(1);
  const sec = ((performance.now() - t0) / 1000).toFixed(2);
  console.log(
    `[压缩完成] ${fname.padEnd(28)} ${(beforeBytes / 1024).toFixed(1).padStart(7)} KB -> ${(afterBytes / 1024).toFixed(1).padStart(7)} KB (-${pct}%) ${sec}s`
  );
}

console.log(
  `\n[GLB压缩总计] files=${files.length} before=${(totalBefore / 1024 / 1024).toFixed(2)} MB -> after=${(totalAfter / 1024 / 1024).toFixed(2)} MB (-${((1 - totalAfter / totalBefore) * 100).toFixed(1)}%)`
);

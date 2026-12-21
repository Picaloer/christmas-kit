/**
 * 构建脚本：使用 esbuild 将 src/main.js 与 src/styles.css 打包至 dist/。
 * 产物采用 IIFE 格式，确保直接双击 index.html（file:// 协议）或通过 HTTP 服务均能离线运行。
 */
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');

async function build() {
  fs.mkdirSync(DIST_DIR, { recursive: true });

  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'main.js')],
    bundle: true,
    format: 'iife',
    target: ['es2020'],
    outfile: path.join(DIST_DIR, 'app.bundle.js'),
    minify: true,
    sourcemap: false,
    legalComments: 'none',
    logLevel: 'info',
  });

  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'styles.css')],
    bundle: true,
    outfile: path.join(DIST_DIR, 'styles.css'),
    minify: true,
    logLevel: 'info',
  });

  // 构建产物完整性断言，避免发布空文件或缺少入口脚本
  const jsPath = path.join(DIST_DIR, 'app.bundle.js');
  const cssPath = path.join(DIST_DIR, 'styles.css');
  const htmlPath = path.join(ROOT, 'index.html');

  assert.ok(fs.existsSync(jsPath), 'dist/app.bundle.js 未生成');
  assert.ok(fs.existsSync(cssPath), 'dist/styles.css 未生成');
  assert.ok(fs.existsSync(htmlPath), '根目录 index.html 不存在');

  const jsStat = fs.statSync(jsPath);
  const cssStat = fs.statSync(cssPath);
  assert.ok(jsStat.size > 50_000, `JS 产物过小，疑似未打包 Three.js: ${jsStat.size} bytes`);
  assert.ok(cssStat.size > 4_000, `CSS 产物过小: ${cssStat.size} bytes`);

  console.log(
    `[构建系统] 打包完成 jsBytes=${jsStat.size} cssBytes=${cssStat.size} target=iife`
  );
}

build().catch((err) => {
  console.error('[构建系统] 打包失败', err);
  process.exit(1);
});

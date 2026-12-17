// Gom index.html thành thư mục www/ chạy được offline trong app Android:
// thư viện QR và font Be Vietnam Pro nằm sẵn trong máy, không tải từ mạng.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const www = path.join(root, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'fonts', 'files'), { recursive: true });

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// 1) thư viện QR
const qrTag = /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/qrcode-generator@[^"]+"><\/script>/;
if (!qrTag.test(html)) throw new Error('Không thấy thẻ script qrcode-generator trong index.html');
fs.copyFileSync(path.join(root, 'node_modules/qrcode-generator/qrcode.js'), path.join(www, 'qrcode.js'));
html = html.replace(qrTag, '<script src="qrcode.js"></script>');

// 2) font
const fontLink = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^"]*">/;
if (!fontLink.test(html)) throw new Error('Không thấy thẻ link Google Fonts trong index.html');
const fsrc = path.join(root, 'node_modules/@fontsource/be-vietnam-pro');
const weights = [400, 500, 700, 800, 900];
const subsets = ['vietnamese', 'latin-ext', 'latin'];
let css = '';
for (const w of weights) for (const s of subsets) {
  const file = path.join(fsrc, `${s}-${w}.css`);
  if (!fs.existsSync(file)) throw new Error('Thiếu font: ' + file);
  css += fs.readFileSync(file, 'utf8').replace(/url\(\.\/files\//g, 'url(files/') + '\n';
}
for (const f of fs.readdirSync(path.join(fsrc, 'files'))) {
  if (/-(vietnamese|latin-ext|latin)-(400|500|700|800|900)-normal\.woff2$/.test(f)) {
    fs.copyFileSync(path.join(fsrc, 'files', f), path.join(www, 'fonts', 'files', f));
  }
}
fs.writeFileSync(path.join(www, 'fonts', 'be-vietnam-pro.css'), css);
html = html.replace(fontLink, '<link rel="stylesheet" href="fonts/be-vietnam-pro.css">');

fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('Đã tạo www/ (' + Math.round(fs.statSync(path.join(www, 'index.html')).size / 1024) + ' KB index.html)');

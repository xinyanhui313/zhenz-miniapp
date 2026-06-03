/**
 * 从 SVG 生成 PNG 图标到 src/static/
 * 运行: node scripts/gen-icons.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../src/static');

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.error('请先安装 sharp: npm i -D sharp');
  process.exit(1);
}

function svgIcon(paths, color = '#8E8E93', size = 24) {
  const body = Array.isArray(paths) ? paths.join('') : paths;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

const cartPaths = (c) => [
  `<circle cx="9" cy="20" r="1.5" fill="${c}"/>`,
  `<circle cx="18" cy="20" r="1.5" fill="${c}"/>`,
  '<path d="M2 3h2l2.4 12.4a1.5 1.5 0 001.5 1.1h9.7a1.5 1.5 0 001.4-1l1.6-8.5H6"/>',
];

const icons = {
  home: [
    '<path d="M3 10.5L12 4l9 6.5V20a1.5 1.5 0 01-1.5 1.5H4.5A1.5 1.5 0 013 20V10.5z"/>',
    '<path d="M9 21V13h6v8"/>',
  ],
  category: [
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/>',
    '<rect x="14" y="3" width="7" height="7" rx="1.5"/>',
    '<rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    '<rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  ],
  cart: null,
  user: [
    '<circle cx="12" cy="8" r="4"/>',
    '<path d="M5 21c0-4 3.5-7 7-7s7 3 7 7"/>',
  ],
  order: [
    '<path d="M6 4h12l2 4v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>',
    '<path d="M6 8h14"/>',
    '<path d="M9 12h6M9 16h4"/>',
  ],
  'arrow-right': '<path d="M9 6l6 6-6 6"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
  fire: '<path d="M12 3c1 4-4 5-2 9 1 2 4 2 6 0 3-1 5-5 3-8-1-2-4-3-7-1z"/>',
  location: '<path d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M6 3h4l2 5-2.5 1.5a11 11 0 005 5L17 12l5 2v4a2 2 0 01-2 2A15 15 0 013 5a2 2 0 012-2z"/>',
  delete: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1-3h10l1 3M9 7v12a1 1 0 001 1h4a1 1 0 001-1V7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  'cart-add': null,
  'empty-cart': [
    '<circle cx="10" cy="20" r="1.5"/>',
    '<circle cx="17" cy="20" r="1.5"/>',
    '<path d="M3 4h2l2 12h10l3-8H9"/>',
    '<path d="M12 10v4M10 12h4" stroke-dasharray="0"/>',
  ],
  gift: '<rect x="3" y="10" width="18" height="11" rx="1"/><path d="M12 10V21M3 14h18M8 10c0-2 1.5-4 4-4s4 2 4 4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z"/>',
};

const categoryIcons = {
  hot: '<path d="M12 2l2.4 7.2H22l-6 4.6 2.3 7.2L12 16.4 5.7 21l2.3-7.2-6-4.6h7.6z"/>',
  digital: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M10 17h4"/>',
  fashion: '<path d="M8 6l4-3 4 3 4 14H4L8 6z"/>',
  beauty: '<circle cx="12" cy="10" r="4"/><path d="M8 20c0-3 2-5 4-5s4 2 4 5"/>',
};

async function writePng(svg, outPath, px) {
  await sharp(Buffer.from(svg)).resize(px, px).png().toFile(outPath);
}

async function main() {
  const dirs = ['icons', 'tab', 'category'];
  dirs.forEach((d) => fs.mkdirSync(path.join(root, d), { recursive: true }));

  const gray = '#8E8E93';
  const primary = '#FF6B4A';

  const cartAddPaths = (c) => [
    `<circle cx="9" cy="19" r="1.5" fill="${c}"/>`,
    `<circle cx="17" cy="19" r="1.5" fill="${c}"/>`,
    '<path d="M2 4h2l2 10h11l2-6H8"/>',
    '<path d="M19 8v6M16 11h6"/>',
  ];

  for (const [name, paths] of Object.entries(icons)) {
    let p = paths;
    if (name === 'cart') p = cartPaths(gray);
    if (name === 'cart-add') p = cartAddPaths(gray);
    const svg = svgIcon(p, gray, 48);
    let pActive = paths;
    if (name === 'cart') pActive = cartPaths(primary);
    if (name === 'cart-add') pActive = cartAddPaths(primary);
    const svgActive = svgIcon(pActive, primary, 48);
    await writePng(svg, path.join(root, 'icons', `${name}.png`), 96);
    if (['home', 'category', 'cart', 'user'].includes(name)) {
      await writePng(svg, path.join(root, 'tab', `${name}.png`), 81);
      await writePng(svgActive, path.join(root, 'tab', `${name}-active.png`), 81);
    }
  }

  for (const [name, paths] of Object.entries(categoryIcons)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="${primary}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
    await writePng(svg, path.join(root, 'category', `${name}.png`), 96);
  }

  // placeholder & avatar
  const placeholder = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
    <rect fill="#F0F2F5" width="400" height="400"/>
    <rect x="120" y="130" width="160" height="120" rx="12" fill="#E4E7ED"/>
    <circle cx="160" cy="175" r="18" fill="#C8CDD6"/>
    <path d="M130 230 L200 180 L270 230 L270 250 L130 250 Z" fill="#C8CDD6"/>
    <text x="200" y="310" text-anchor="middle" fill="#B0B5BF" font-size="28" font-family="sans-serif">暂无图片</text>
  </svg>`;
  const avatar = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF8A65"/><stop offset="100%" stop-color="#FF6B4A"/></linearGradient></defs>
    <rect fill="url(#g)" width="200" height="200"/>
    <circle cx="100" cy="78" r="36" fill="rgba(255,255,255,.9)"/>
    <ellipse cx="100" cy="165" rx="52" ry="40" fill="rgba(255,255,255,.85)"/>
  </svg>`;
  const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="750" height="280">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF8F6B"/><stop offset="100%" stop-color="#FF5C4D"/></linearGradient></defs>
    <rect fill="url(#bg)" width="750" height="280"/>
    <circle cx="620" cy="60" r="80" fill="rgba(255,255,255,.12)"/>
    <circle cx="680" cy="200" r="50" fill="rgba(255,255,255,.08)"/>
  </svg>`;

  await sharp(Buffer.from(placeholder)).png().toFile(path.join(root, 'placeholder.png'));
  await sharp(Buffer.from(avatar)).png().toFile(path.join(root, 'avatar.png'));
  await sharp(Buffer.from(banner)).png().toFile(path.join(root, 'banner.png'));

  console.log('图标已生成到 src/static/');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

import sharp from 'sharp';
import { resolve } from 'path';

const sizes = [192, 512];
const svgIcon = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="100" fill="#020617"/>
  <circle cx="256" cy="256" r="160" fill="#38bdf8"/>
  <circle cx="280" cy="230" r="120" fill="#0ea5e9"/>
  <path d="M 256 180 A 100 100 0 0 0 156 280 A 80 80 0 0 0 236 360 L 336 360 A 60 60 0 0 0 336 240 A 70 70 0 0 0 256 180 Z" fill="#ffffff"/>
</svg>
`;

async function generateIcons() {
  for (const size of sizes) {
    await sharp(Buffer.from(svgIcon))
      .resize(size, size)
      .png()
      .toFile(resolve('public', `pwa-${size}x${size}.png`));
    console.log(`Generated pwa-${size}x${size}.png`);
  }
}

generateIcons().catch(console.error);

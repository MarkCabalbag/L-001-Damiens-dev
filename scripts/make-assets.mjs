// Generates favicon set, share image and a public logo from the client's own logo.
// No text is drawn (so no font is needed): the logo carries the name.
import sharp from 'sharp';
import fs from 'node:fs/promises';

const logo = 'src/assets/brand/logo.png';
const logoRev = 'src/assets/brand/logo-reversed.png';
await fs.mkdir('public', { recursive: true });
await fs.copyFile(logo, 'public/logo.png');

// Favicon: the flame-drop from the logo, on white, square.
const mark = await sharp(logo).extract({ left: 33, top: 47, width: 30, height: 41 }).toBuffer();
const square = async (size) =>
  sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: await sharp(mark).resize({ height: Math.round(size * 0.66), fit: 'inside' }).toBuffer(), gravity: 'centre' }])
    .png()
    .toBuffer();
await fs.writeFile('public/favicon.png', await square(64));
await fs.writeFile('public/apple-touch-icon.png', await square(180));

// Share image 1200x630: deep charcoal, reversed logo, a red bar, two real job photos.
const W = 1200, H = 630;
const photoA = await sharp('src/assets/photos/drain-pipe-interior.jpg').resize(330, 630, { fit: 'cover' }).toBuffer();
const photoB = await sharp('src/assets/photos/pump-station-jetting.jpg').resize(330, 630, { fit: 'cover' }).toBuffer();
const logoBig = await sharp(logoRev).resize({ width: 480 }).toBuffer();
await sharp({ create: { width: W, height: H, channels: 3, background: '#272222' } })
  .composite([
    { input: photoA, left: 540, top: 0 },
    { input: photoB, left: 870, top: 0 },
    { input: Buffer.from(`<svg width="12" height="${H}"><rect width="12" height="${H}" fill="#E03F40"/></svg>`), left: 528, top: 0 },
    { input: logoBig, left: 36, top: 252 },
  ])
  .png()
  .toFile('public/share.png');
console.log('assets written');

/**
 * convert-images.js
 * Converts all source PNGs to optimised WebP format.
 * Run once: node scripts/convert-images.js
 */

const sharp = require('sharp');
const path  = require('path');
const fs    = require('fs');

const SRC_DIR  = 'D:\\Razzaq Perfume\\Assests Razzaq';
const DEST_DIR = path.join(__dirname, '..', 'assets', 'images');

const images = [
  { src: 'hero-bottle.png',         out: 'hero-bottle.webp',         width: 900  },
  { src: 'about-bottle-card.png',   out: 'about-bottle-card.webp',   width: 400 },
  { src: 'about-bottle-circle.png', out: 'about-bottle-circle.webp', width: 800  },
  { src: 'product-blue.png',        out: 'product-blue.webp',        width: 600  },
  { src: 'product-amber.png',       out: 'product-amber.webp',       width: 600  },
  { src: 'product-desert.png',      out: 'product-desert.webp',      width: 600  },
  { src: 'offer-bottle.png',        out: 'offer-bottle.webp',        width: 700  },
  { src: 'newsletter-decor.png',    out: 'newsletter-decor.webp',    width: 300  },
];

fs.mkdirSync(DEST_DIR, { recursive: true });

(async () => {
  let totalSaved = 0;

  for (const img of images) {
    const srcPath  = path.join(SRC_DIR, img.src);
    const destPath = path.join(DEST_DIR, img.out);

    if (!fs.existsSync(srcPath)) {
      console.warn(`⚠  SKIP – not found: ${srcPath}`);
      continue;
    }

    const srcSize = fs.statSync(srcPath).size;

    await sharp(srcPath)
      .resize({ width: img.width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(destPath);

    const destSize = fs.statSync(destPath).size;
    const saved    = ((1 - destSize / srcSize) * 100).toFixed(1);
    totalSaved    += srcSize - destSize;

    console.log(`✓  ${img.out.padEnd(32)} ${(srcSize/1024/1024).toFixed(1)} MB → ${(destSize/1024).toFixed(0)} KB  (${saved}% smaller)`);
  }

  console.log(`\n🎉 Total saved: ${(totalSaved/1024/1024).toFixed(1)} MB`);
})();

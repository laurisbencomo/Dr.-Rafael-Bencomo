import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUTPUT_DIR = path.resolve('images/optimized');
const WIDTHS = [640, 960, 1280];

/**
 * Catálogo de fotos del carrusel de portada.
 * Todas se normalizan a relación 4:5 con balance frío sutil.
 * Las fotos con monitor de ecógrafo incluyen máscaras de privacidad
 * para anonimizar la barra superior de datos del paciente.
 */
const IMAGES = [
  {
    name: 'dr-bencomo',
    source: 'images/20261218_132803_5b8ade5a.jpg',
    topFactor: 0.15,
    privacyRects: [],
  },
  {
    name: 'consulta-ecografia',
    source: 'images/consulta-ecografia.jpg',
    topFactor: 0.45,
    // Franja superior dentro del cristal del monitor Mindray al fondo
    privacyRects: [{ x: 0.525, y: 0.312, w: 0.165, h: 0.025, angle: 0 }],
  },
  {
    name: 'consulta-doppler',
    source: 'images/consulta-doppler.jpg',
    topFactor: 0.35,
    // Barra superior de datos del paciente dentro de la pantalla Mindray
    privacyRects: [{ x: 0.425, y: 0.215, w: 0.39, h: 0.032, angle: 0 }],
  },
  {
    name: 'consulta-doctor',
    source: 'images/consulta-doctor.jpg',
    topFactor: 0.15,
    // Barra superior de datos del paciente dentro de la pantalla Sony inclinada
    privacyRects: [{ x: 0.185, y: 0.072, w: 0.36, h: 0.036, angle: 11.5 }],
  },
];

function buildPrivacyOverlay(width, height, rects) {
  if (!rects.length) return null;

  const shapes = rects
    .map(({ x, y, w, h, angle = 0 }) => {
      const rx = Math.round(x * width);
      const ry = Math.round(y * height);
      const rw = Math.round(w * width);
      const rh = Math.round(h * height);
      const cx = rx + Math.round(rw / 2);
      const cy = ry + Math.round(rh / 2);
      const transform = angle ? ` transform="rotate(${angle} ${cx} ${cy})"` : '';
      return `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="4" fill="#121822" fill-opacity="0.96"${transform} />`;
    })
    .join('');

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${shapes}</svg>`
  );
}

async function processImage(item) {
  const sourcePath = path.resolve(item.source);
  const meta = await sharp(sourcePath).metadata();
  const isRotated = (meta.orientation ?? 1) >= 5;
  const orientedWidth = isRotated ? (meta.height ?? 3060) : (meta.width ?? 1125);
  const orientedHeight = isRotated ? (meta.width ?? 4080) : (meta.height ?? 1500);

  const cropWidth = orientedWidth;
  const cropHeight = Math.min(orientedHeight, Math.round(cropWidth * 1.25));
  const topOffset = Math.max(
    0,
    Math.round((orientedHeight - cropHeight) * (item.topFactor ?? 0.2))
  );

  for (const width of WIDTHS) {
    const height = Math.round(width * 1.25);
    const overlay = buildPrivacyOverlay(width, height, item.privacyRects);

    let pipeline = sharp(sourcePath)
      .rotate()
      .extract({
        left: 0,
        top: topOffset,
        width: cropWidth,
        height: cropHeight,
      })
      .resize(width, height, {
        fit: 'cover',
        position: 'top',
        withoutEnlargement: false,
      })
      .modulate({ saturation: 0.94, brightness: 1.01 })
      .recomb([
        [0.98, 0, 0],
        [0, 0.99, 0],
        [0, 0, 1.03],
      ]);

    if (overlay) {
      pipeline = pipeline.composite([{ input: overlay, top: 0, left: 0 }]);
    }

    const baseName = path.join(OUTPUT_DIR, `${item.name}-${width}`);

    await Promise.all([
      pipeline.clone().avif({ quality: 58, effort: 4 }).toFile(`${baseName}.avif`),
      pipeline.clone().webp({ quality: 80 }).toFile(`${baseName}.webp`),
      pipeline.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${baseName}.jpg`),
    ]);

    console.log(`Generado ${item.name}-${width}.{avif,webp,jpg} (${width}x${height})`);
  }
}

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  for (const item of IMAGES) {
    await processImage(item);
  }
}

run().catch((err) => {
  console.error('Error optimizando imágenes:', err);
  process.exit(1);
});

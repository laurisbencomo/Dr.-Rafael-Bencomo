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

async function processLogo() {
  const sourcePath = path.resolve('images/logo-rb.jpg');
  const crop = { left: 112, top: 100, width: 800, height: 800 };

  const base = sharp(sourcePath).extract(crop);

  await Promise.all([
    base
      .clone()
      .resize(32, 32, { fit: 'cover' })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUTPUT_DIR, 'favicon-32.png')),
    base
      .clone()
      .resize(180, 180, { fit: 'cover' })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUTPUT_DIR, 'favicon-180.png')),
    base
      .clone()
      .resize(160, 160, { fit: 'cover' })
      .webp({ quality: 88 })
      .toFile(path.join(OUTPUT_DIR, 'logo-rb-160.webp')),
    base
      .clone()
      .resize(160, 160, { fit: 'cover' })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUTPUT_DIR, 'logo-rb-160.png')),
    base
      .clone()
      .resize(512, 512, { fit: 'cover' })
      .webp({ quality: 88 })
      .toFile(path.join(OUTPUT_DIR, 'logo-rb-512.webp')),
    base
      .clone()
      .resize(512, 512, { fit: 'cover' })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUTPUT_DIR, 'logo-rb-512.png')),
  ]);

  console.log('Generado logo-rb y favicons (32, 160, 180, 512 px)');
}

const STUDY_IMAGES = [
  {
    name: 'estudio-ecografia',
    source: 'images/consulta-ecografia-pantalla.jpg',
    topFactor: 0.2,
    // Barra superior de datos del paciente en el monitor Sony (anonimizada)
    privacyRects: [{ x: 0.11, y: 0.085, w: 0.56, h: 0.075, angle: 4.5 }],
  },
  { name: 'estudio-citologia', source: 'images/estudio-citologia.jpg' },
  { name: 'estudio-biopsia', source: 'images/estudio-biopsia.jpg' },
  { name: 'estudio-vph', source: 'images/estudio-vph.jpg' },
  { name: 'estudio-quirurgica', source: 'images/estudio-quirurgica.jpg' },
];

async function processStudies() {
  for (const item of STUDY_IMAGES) {
    const srcPath = path.resolve(item.source);
    const meta = await sharp(srcPath).metadata();
    const srcW = meta.width ?? 1125;
    const srcH = meta.height ?? 1500;
    const cropH = Math.min(srcH, Math.round(srcW * 0.75));
    const topOffset =
      typeof item.topFactor === 'number'
        ? Math.max(0, Math.round(srcH * item.topFactor))
        : Math.max(0, Math.round((srcH - cropH) / 2));

    for (const width of [480, 800]) {
      const height = Math.round(width * 0.75);
      const overlay = item.privacyRects?.length
        ? buildPrivacyOverlay(width, height, item.privacyRects)
        : null;

      let pipeline = sharp(srcPath)
        .extract({ left: 0, top: topOffset, width: srcW, height: cropH })
        .resize(width, height, { fit: 'cover', position: 'center' });

      if (overlay) {
        pipeline = pipeline.composite([{ input: overlay, top: 0, left: 0 }]);
      }

      const baseName = path.join(OUTPUT_DIR, `${item.name}-${width}`);
      await Promise.all([
        pipeline.clone().avif({ quality: 58, effort: 4 }).toFile(`${baseName}.avif`),
        pipeline.clone().webp({ quality: 82 }).toFile(`${baseName}.webp`),
        pipeline.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${baseName}.jpg`),
      ]);
    }
    console.log(`Generado ${item.name}-{480,800}.{avif,webp,jpg}`);
  }
}

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  for (const item of IMAGES) {
    await processImage(item);
  }
  await processLogo();
  await processStudies();
}

run().catch((err) => {
  console.error('Error optimizando imágenes:', err);
  process.exit(1);
});

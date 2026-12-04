/**
 * Gera variantes responsivas em WebP para todas as fotos de /assets/web.
 *
 * Rodado automaticamente antes de `next build` / `next dev` (scripts prebuild/predev).
 * Também pode ser executado manualmente: `npm run images`
 *
 * Saída:
 *   public/images/opt/<caminho>/<nome>-<largura>.webp
 *   src/lib/image-manifest.ts  (mapa usado pelo loader do next/image)
 *
 * Os arquivos de /assets/web continuam intactos e são a fonte única de verdade.
 * Eles não são publicados: só as variantes WebP chegam ao site.
 */
import { promises as fs } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "assets", "web");
const OUTPUT_DIR = path.join(ROOT, "public", "images", "opt");
const MANIFEST_FILE = path.join(ROOT, "src", "lib", "image-manifest.ts");

/** Deve espelhar `images.deviceSizes` em next.config.ts. */
const TARGET_WIDTHS = [640, 1080, 1600, 2200];

const WEBP_OPTIONS = {
  quality: 82,
  effort: 5,
  smartSubsample: true,
};

const IMAGE_RE = /\.(jpe?g|png|webp)$/i;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (IMAGE_RE.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function isUpToDate(output, sourceMtime) {
  try {
    const stat = await fs.stat(output);
    return stat.mtimeMs >= sourceMtime;
  } catch {
    return false;
  }
}

async function main() {
  try {
    await fs.access(SOURCE_DIR);
  } catch {
    console.warn(`[imagens] pasta de origem não encontrada: ${SOURCE_DIR}`);
    return;
  }

  const files = (await walk(SOURCE_DIR)).sort();
  const manifest = {};
  let created = 0;
  let skipped = 0;
  let sourceBytes = 0;
  let outputBytes = 0;

  for (const file of files) {
    const rel = path.relative(SOURCE_DIR, file).split(path.sep).join("/");
    const parsed = path.parse(rel);
    const sourceStat = await fs.stat(file);
    sourceBytes += sourceStat.size;

    const source = await fs.readFile(file);
    const version = createHash("sha256").update(source).digest("hex").slice(0, 12);
    const image = sharp(source, { failOn: "none" });
    const meta = await image.metadata();
    const { width: sourceWidth, height: sourceHeight } = meta.autoOrient;
    if (!sourceWidth || !sourceHeight) {
      console.warn(`[imagens] ignorando (sem dimensões): ${rel}`);
      continue;
    }

    // Só gera larguras menores que a original, limitadas à maior largura útil.
    const maxTarget = TARGET_WIDTHS[TARGET_WIDTHS.length - 1];
    const widths = [...new Set(
      [...TARGET_WIDTHS.filter((w) => w < sourceWidth), Math.min(sourceWidth, maxTarget)]
    )].sort((a, b) => a - b);

    const outDir = path.join(OUTPUT_DIR, parsed.dir);
    await fs.mkdir(outDir, { recursive: true });

    // Mantém os endereços dos JPGs já publicados. foto.png e foto.jpg não colidem.
    const suffix = parsed.ext === ".jpg" ? ".webp" : `${parsed.ext}.webp`;
    for (const width of widths) {
      const outFile = path.join(outDir, `${parsed.name}-${width}${suffix}`);
      if (await isUpToDate(outFile, sourceStat.mtimeMs)) {
        skipped += 1;
      } else {
        await image.clone()
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp(WEBP_OPTIONS)
          .toFile(outFile);
        created += 1;
      }
      const st = await fs.stat(outFile);
      outputBytes += st.size;
    }

    manifest[`/images/web/${rel}`] = {
      path: rel.slice(0, -parsed.ext.length).split("/").map(encodeURIComponent).join("/"),
      suffix,
      version,
      widths,
      width: sourceWidth,
      height: sourceHeight,
    };
  }

  const manifestSource = `// Arquivo gerado automaticamente por scripts/optimize-images.mjs\n// Não edite à mão. Rode \`npm run images\` para regenerar.\n\nexport type ImageManifestEntry = {\n  path: string;\n  suffix: string;\n  version: string;\n  widths: number[];\n  width: number;\n  height: number;\n};\n\nexport const imageManifest: Record<string, ImageManifestEntry> = ${JSON.stringify(
    manifest,
    null,
    2
  )};\n`;

  await fs.mkdir(path.dirname(MANIFEST_FILE), { recursive: true });
  await fs.writeFile(MANIFEST_FILE, manifestSource, "utf8");

  const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
  console.log(
    `[imagens] ${files.length} fotos | ${created} variantes criadas, ${skipped} reaproveitadas`
  );
  console.log(
    `[imagens] originais ${mb(sourceBytes)} → variantes WebP ${mb(outputBytes)}`
  );
}

main().catch((error) => {
  console.error("[imagens] falhou:", error);
  process.exitCode = 1;
});

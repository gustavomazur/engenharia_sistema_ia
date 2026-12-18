// Gera variantes AVIF/WebP responsivas dos banners.
// Originais em assets-src/banners/*.png → public/banners/{nome}-{largura}.{avif,webp}
// Uso: pnpm --filter web optimize:images (os arquivos gerados são versionados).
import { mkdir, readdir, stat } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import sharp from 'sharp'

const root = join(import.meta.dirname, '..')
const sourceDir = join(root, 'assets-src', 'banners')
const outputDir = join(root, 'public', 'banners')

/** Larguras alinhadas ao `sizes` do AuthTemplate (mobile ~540px, tablet ~623px, desktop ~1008px). */
const widths = [672, 1008, 1344]
const formats = [
  { ext: 'avif', options: { quality: 55, effort: 6 } },
  { ext: 'webp', options: { quality: 75, effort: 6 } },
]

await mkdir(outputDir, { recursive: true })

const sources = (await readdir(sourceDir)).filter((file) => /\.(png|jpe?g)$/i.test(file))

for (const file of sources) {
  const name = basename(file, extname(file))
  for (const width of widths) {
    for (const { ext, options } of formats) {
      const target = join(outputDir, `${name}-${width}.${ext}`)
      await sharp(join(sourceDir, file))
        .resize({ width, withoutEnlargement: true })
        .toFormat(ext, options)
        .toFile(target)
      const { size } = await stat(target)
      console.info(`${basename(target)}: ${(size / 1024).toFixed(0)} KiB`)
    }
  }
}

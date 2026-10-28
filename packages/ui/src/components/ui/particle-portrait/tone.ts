// Tone map for the halftone portrait: crop, luma curve, local contrast, collar fade.

const CROP = { x: 0.16, y: 0.04, size: 0.66 } // head-and-shoulders window of the source (0..1)
const LUMA_LO = 0.15 // backdrop level: below this is empty
const LUMA_HI = 0.92
const DETAIL = 1.1 // unsharp amount: features come from gradients, not clumps
const BLUR_DIV = 10 // blur radius ~ g / BLUR_DIV
const FADE_FROM = 0.72 // crop-space y where the collar starts to fade out
const FADE_TO = 0.98
const FADE_MIN = 0.18

/** g×g tones (0..1) over the crop window. Downsampling is done by the browser (area average). */
export function toneMap(img: HTMLImageElement, g: number): Float32Array | null {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  const src = Math.min(iw, ih)
  const read = (size: number, from?: HTMLCanvasElement) => {
    const c = document.createElement("canvas")
    c.width = c.height = size
    const x = c.getContext("2d", { willReadFrequently: true })
    if (!x) return null
    x.imageSmoothingQuality = "high"
    if (from) x.drawImage(from, 0, 0, size, size)
    else x.drawImage(img, CROP.x * src, CROP.y * src, CROP.size * src, CROP.size * src, 0, 0, size, size)
    return { c, d: x.getImageData(0, 0, size, size).data }
  }
  const full = read(g)
  // tiny copy scaled back up = cheap wide blur for the local-contrast pass
  const small = full && read(Math.max(2, Math.round(g / BLUR_DIV)), full.c)
  const blur = small && read(g, small.c)
  if (!full || !blur) return null
  const lum = (d: Uint8ClampedArray, o: number) => (0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]) / 255
  const norm = (l: number) => Math.min(1, Math.max(0, (l - LUMA_LO) / (LUMA_HI - LUMA_LO)))
  const out = new Float32Array(g * g)
  for (let i = 0; i < out.length; i++) {
    const l = norm(lum(full.d, i * 4))
    const b = norm(lum(blur.d, i * 4))
    const ft = Math.min(1, Math.max(0, ((i / g / g) - FADE_FROM) / (FADE_TO - FADE_FROM)))
    const fade = 1 - (1 - FADE_MIN) * ft * ft * (3 - 2 * ft)
    // near-linear on skin so the face keeps its full range; detail scales with brightness
    out[i] = Math.min(1, Math.max(0, l + DETAIL * (l - b) * l)) * fade
  }
  return out
}

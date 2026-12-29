import { __unstable__loadDesignSystem } from 'tailwindcss'
import { themeColors } from './colors.mjs'

const colors = themeColors(Number(process.argv[2]))
const design = await __unstable__loadDesignSystem(`@theme { ${colors} }`)

for (let calls = 0; calls <= 2; calls++) {
  if (calls) design.canonicalizeCandidates(['transition-colors'], { collapse: false })
  global.gc()
  console.log(calls, Math.round(process.memoryUsage().heapUsed / 1024 ** 2), 'MiB')
}
console.log(design.getClassList().length, 'classes')

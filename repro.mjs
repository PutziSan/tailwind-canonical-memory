import { __unstable__loadDesignSystem } from 'tailwindcss'

const colors = Array.from({ length: Number(process.argv[2]) }, (_, i) =>
  `--color-test-${i}: #${i.toString(16).padStart(6, '0')};`
).join('\n')
const design = await __unstable__loadDesignSystem(`@theme { ${colors} }`)

for (let calls = 0; calls <= 2; calls++) {
  if (calls) design.canonicalizeCandidates(['transition-colors'], { collapse: false })
  global.gc()
  console.log(calls, Math.round(process.memoryUsage().heapUsed / 1024 ** 2), 'MiB')
}
console.log(design.getClassList().length, 'classes')

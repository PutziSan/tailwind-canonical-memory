import { themeColors } from './colors.mjs'

const count = Number(process.argv[2] ?? 2500)
if (!Number.isSafeInteger(count) || count < 1) {
  throw new Error('Expected a positive integer for the number of colors')
}

console.log(`@import "tailwindcss" source(none);
@theme { --color-*: initial;
${themeColors(count)}
}`)

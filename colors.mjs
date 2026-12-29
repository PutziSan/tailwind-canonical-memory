export function themeColors(count) {
  return Array.from({ length: count }, (_, i) =>
    `--color-test-${i}: #${i.toString(16).padStart(6, '0')};`
  ).join('\n')
}

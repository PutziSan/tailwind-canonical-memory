# Tailwind CSS CLI memory use with large color palettes

With 2,500 theme colors, the standalone Tailwind CSS 4.3.5 CLI used about 2.2 GiB of peak memory to canonicalize `transition-colors`. The same command with `flex` used 70 MiB. Both commands returned their input unchanged.

## Reproduce with the standalone CLI

These commands use Linux x64 and GNU time. Node.js generates the CSS file without installing any npm packages.

Download the [standalone CLI](https://github.com/tailwindlabs/tailwindcss/releases/tag/v4.3.5) into the repository root as `tailwindcss`. On Linux x64, run the following commands to download and verify the binary.

```sh
curl -fL https://github.com/tailwindlabs/tailwindcss/releases/download/v4.3.5/tailwindcss-linux-x64 -o tailwindcss
echo 'e47695cee3f0d90623a91f3939b08bdee610eb5ad99340adff9d4145b284d6cc  tailwindcss' | sha256sum -c - && chmod +x tailwindcss
```

Generate a theme and run each class in a fresh process.

```sh
node make-theme.mjs 2500 > theme.css
/usr/bin/time -v ./tailwindcss canonicalize --css theme.css flex
/usr/bin/time -v ./tailwindcss canonicalize --css theme.css transition-colors
```

Repeat with `node make-theme.mjs 100 > theme.css` to see how the palette size affects each class. The generator replaces the default palette with the requested number of colors.

### Example results

One run per case on Linux x64. Peak RSS is the maximum resident set size reported by GNU time, rounded here for readability.

| Theme colors | Class | Elapsed | Peak RSS |
| ---: | --- | ---: | ---: |
| 100 | `flex` | 0.14 s | 63 MiB |
| 100 | `transition-colors` | 2.37 s | 242 MiB |
| 2,500 | `flex` | 0.18 s | 70 MiB |
| 2,500 | `transition-colors` | 19.73 s | 2.18 GiB |

## Optional Node.js measurements

These tests use Tailwind's unstable design system API to measure the first call separately from the second. They use the same generated colors and set `collapse: false`. Tested with Node.js 24.22.1 and Tailwind CSS 4.3.5.

Leave `NODE_OPTIONS` unset so the worker can enforce its own heap limit.

```sh
npm ci
npm run measure
npm run worker
```

`npm run measure` starts a fresh process per palette. It prints the call count and JavaScript heap used after forced garbage collection, then the class count. For 2,500 colors, the heap went from 7 MiB to 1,185 MiB on the first call and stayed at 1,185 MiB on the second. The CLI table above measures peak memory for the entire process.

`npm run worker` runs the larger case with a 1 GiB old-generation limit. On the tested version the worker fails during the first call with `ERR_WORKER_OUT_OF_MEMORY` and the command exits with status 1.

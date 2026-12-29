# Tailwind CSS canonicalization memory reproduction

This example calls Tailwind CSS 4.3.5 directly from Node.js. The only candidate is `transition-colors`. Both calls use `collapse: false`.

## Run

Tested with Node.js 24.22.1 on Linux x64. Leave `NODE_OPTIONS` unset so the worker can enforce its own heap limit.

```sh
npm ci
npm run measure
npm run worker
```

## What to look for

`npm run measure` runs two fresh processes, one with 100 generated theme colors and one with 2,500. Each line shows the number of calls so far and the JavaScript heap used after forced garbage collection. The script prints the class count after the last measurement.

On the larger theme the first call retains over 1 GiB. Repeating the same call has little effect. Exact values vary by environment.

`npm run worker` runs the larger case in a Node worker with a 1 GiB old-generation limit. On the tested version the worker exits with `ERR_WORKER_OUT_OF_MEMORY` during the first call. The command returns a nonzero exit code when that happens.

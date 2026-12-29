import { Worker } from 'node:worker_threads'

const worker = new Worker(new URL('./repro.mjs', import.meta.url), {
  argv: ['2500'],
  resourceLimits: { maxOldGenerationSizeMb: 1024 },
})

worker.on('error', (error) => {
  console.error(error.code, error.message)
  process.exitCode = 1
})

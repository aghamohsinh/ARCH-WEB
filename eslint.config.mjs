import next from 'eslint-config-next'

export default [
  // Next.js recommended rules (Core Web Vitals)
  ...next,
  // Project ignores
  {
    ignores: ['.next/**', 'node_modules/**']
  }
]

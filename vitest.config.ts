import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    exclude: ['tests/e2e/**', 'node_modules/**'],
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      exclude: ['node_modules/**'],
      lines: 0.9,
      functions: 0.9,
      branches: 0.9,
      statements: 0.9
    }
  }
})
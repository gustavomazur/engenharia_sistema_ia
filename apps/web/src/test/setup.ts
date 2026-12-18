import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import type { AxeResults } from 'axe-core'
import { afterEach, expect } from 'vitest'
import { formatViolations } from './wcag'

afterEach(() => {
  cleanup()
})

expect.extend({
  toHaveNoViolations(results: AxeResults) {
    const { violations } = results
    return {
      pass: violations.length === 0,
      message: () =>
        violations.length === 0
          ? 'Esperava violações de acessibilidade, mas nenhuma foi encontrada.'
          : `Encontradas ${violations.length} violação(ões) do WCAG AA:\n\n${formatViolations(violations)}`,
    }
  },
})

interface AxeMatchers<R = unknown> {
  /** Falha se o resultado do axe (`checkA11y`) tiver alguma violação do WCAG AA. */
  toHaveNoViolations(): R
}

declare module 'vitest' {
  interface Assertion<R, T> extends AxeMatchers<R> {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}

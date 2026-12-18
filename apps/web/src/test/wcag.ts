import type { Result } from 'axe-core'

/**
 * Critérios de sucesso do WCAG cobertos: níveis A e AA das versões 2.0, 2.1 e 2.2.
 * O nível AA inclui o A, então ambos precisam passar.
 * Compartilhado pelos testes de componente (Vitest) e de navegador (Playwright).
 */
export const WCAG_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

/** Texto legível das violações do axe, para a mensagem de falha do teste. */
export function formatViolations(violations: Result[]): string {
  return violations
    .map((violation) => {
      const criteria = violation.tags.filter((tag) => /^wcag\d{3,}$/.test(tag)).join(', ')
      const nodes = violation.nodes
        .map(
          (node) =>
            `    - ${node.target.join(' ')}\n      ${node.failureSummary?.replace(/\n/g, '\n      ')}`,
        )
        .join('\n')
      return `[${violation.impact}] ${violation.id} (${criteria}): ${violation.help}\n  ${violation.helpUrl}\n${nodes}`
    })
    .join('\n\n')
}

import axe, { type AxeResults } from 'axe-core'
import { WCAG_AA_TAGS } from './wcag'

/**
 * Regras que dependem de layout ou de cores calculadas, que o jsdom não tem.
 * Elas são verificadas no navegador real pelos testes do Playwright (`e2e/`).
 */
const RULES_NEEDING_A_BROWSER = ['color-contrast', 'target-size']

/** Roda o axe-core no elemento renderizado, limitado aos critérios do WCAG AA. */
export function checkA11y(container: Element): Promise<AxeResults> {
  return axe.run(container, {
    runOnly: { type: 'tag', values: WCAG_AA_TAGS },
    rules: Object.fromEntries(RULES_NEEDING_A_BROWSER.map((id) => [id, { enabled: false }])),
    resultTypes: ['violations'],
  })
}

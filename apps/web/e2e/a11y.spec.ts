import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import { formatViolations, WCAG_AA_TAGS } from '../src/test/wcag'

/**
 * Varredura de acessibilidade (WCAG 2.2 AA) das páginas, no navegador real.
 *
 * O axe cobre as regras automatizáveis (inclusive contraste e tamanho de alvo); os demais
 * testes verificam critérios que o axe não cobre, mas que dá para medir na página renderizada.
 * Critérios que exigem julgamento humano (ordem de foco lógica, textos alternativos
 * adequados, leitor de tela...) continuam precisando de revisão manual.
 */

type PageUnderTest = {
  name: string
  path: string
  /** Nome que precisa aparecer no <title> da página (2.4.2). */
  titleKeyword: string
  submitLabel: string
}

const pages: PageUnderTest[] = [
  { name: 'Login', path: '/login', titleKeyword: 'Login', submitLabel: 'Login' },
  { name: 'Cadastro', path: '/cadastro', titleKeyword: 'Cadastro', submitLabel: 'Cadastrar' },
]

async function expectNoAxeViolations(page: Page, testInfo: TestInfo, label: string) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_AA_TAGS).analyze()
  await testInfo.attach(`axe-${label}.json`, {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  })
  expect(
    results.violations,
    `Violações do WCAG AA (${label}):\n\n${formatViolations(results.violations)}`,
  ).toEqual([])
}

async function submitEmptyForm(page: Page, submitLabel: string) {
  await page.getByRole('button', { name: submitLabel, exact: true }).click()
  await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible()
}

for (const target of pages) {
  test.describe(`Página de ${target.name}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(target.path)
      await page.waitForLoadState('networkidle')
    })

    test('axe: sem violações do WCAG AA no estado inicial', async ({ page }, testInfo) => {
      await expectNoAxeViolations(page, testInfo, 'inicial')
    })

    test('axe: sem violações do WCAG AA com erros de validação', async ({ page }, testInfo) => {
      await submitEmptyForm(page, target.submitLabel)
      await expectNoAxeViolations(page, testInfo, 'com-erros')
    })

    test('2.4.2 Título da página: o <title> identifica a página', async ({ page }) => {
      await expect(page).toHaveTitle(new RegExp(target.titleKeyword, 'i'))
    })

    test('1.4.10 Reflow: sem rolagem horizontal', async ({ page }) => {
      const overflow = await page.evaluate(() => {
        const root = document.documentElement
        return { scrollWidth: root.scrollWidth, clientWidth: root.clientWidth }
      })
      expect(
        overflow.scrollWidth,
        `A página tem ${overflow.scrollWidth}px de largura numa janela de ${overflow.clientWidth}px`,
      ).toBeLessThanOrEqual(overflow.clientWidth)
    })

    test('2.1.1 Teclado e 2.4.7 Foco visível: todo controle é alcançável por Tab e mostra o foco', async ({
      page,
    }) => {
      const interactive = page.locator(
        'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      const expected = await interactive.evaluateAll((elements) =>
        elements
          .filter((el) => (el as HTMLElement).offsetParent !== null || el.getClientRects().length > 0)
          .map((el) => el.outerHTML.slice(0, 120)),
      )

      const reached: string[] = []
      const withoutIndicator: string[] = []
      for (let i = 0; i < expected.length; i++) {
        await page.keyboard.press('Tab')
        const focused = await page.evaluate(() => {
          const el = document.activeElement
          if (!el || el === document.body) return null
          const style = getComputedStyle(el)
          const hasOutline = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0
          const hasShadow = style.boxShadow !== 'none'
          return { html: el.outerHTML.slice(0, 120), visible: hasOutline || hasShadow }
        })
        if (!focused) break
        reached.push(focused.html)
        if (!focused.visible) withoutIndicator.push(focused.html)
      }

      expect(
        expected.filter((html) => !reached.includes(html)),
        'Elementos interativos não alcançados pelo Tab',
      ).toEqual([])
      expect(withoutIndicator, 'Elementos sem indicador visível de foco').toEqual([])
    })

    test('3.3.1 Identificação do erro e 4.1.3 Mensagens de status: o erro é anunciado ao enviar', async ({
      page,
    }) => {
      await submitEmptyForm(page, target.submitLabel)

      const focusOnInvalidField = await page.evaluate(
        () => document.activeElement?.getAttribute('aria-invalid') === 'true',
      )
      const liveRegionWithError = await page
        .locator('[role="alert"], [aria-live="assertive"], [aria-live="polite"], [role="status"]')
        .filter({ hasText: /\S/ })
        .count()

      expect(
        focusOnInvalidField || liveRegionWithError > 0,
        'Após o envio inválido, o foco deveria ir para o primeiro campo com erro ou as mensagens ' +
          'deveriam estar numa região viva (role="alert"/aria-live), para o leitor de tela anunciá-las',
      ).toBe(true)
    })

    test('1.4.12 Espaçamento de texto: nenhum texto é cortado com o espaçamento ampliado', async ({
      page,
    }) => {
      // Valores mínimos que o critério exige suportar.
      await page.addStyleTag({
        content: `* {
          line-height: 1.5 !important;
          letter-spacing: 0.12em !important;
          word-spacing: 0.16em !important;
        }
        p { margin-bottom: 2em !important; }`,
      })

      const clipped = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('body *'))
          .filter((el) => {
            const hasText = Array.from(el.childNodes).some(
              (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
            )
            if (!hasText) return false
            const style = getComputedStyle(el)
            const clipsX = ['hidden', 'clip'].includes(style.overflowX)
            const clipsY = ['hidden', 'clip'].includes(style.overflowY)
            return (
              (clipsX && el.scrollWidth > el.clientWidth + 1) ||
              (clipsY && el.scrollHeight > el.clientHeight + 1)
            )
          })
          .map((el) => el.outerHTML.slice(0, 120)),
      )

      expect(clipped, 'Elementos com texto cortado').toEqual([])
    })
  })
}

import { render, screen } from '@testing-library/react'
import { Label } from './Label'
import { checkA11y } from '../../../test/axe'

describe('Label', () => {
  it('rotula o campo associado via htmlFor', () => {
    render(
      <>
        <Label htmlFor="senha">Senha</Label>
        <input id="senha" />
      </>,
    )
    expect(screen.getByLabelText('Senha')).toHaveAttribute('id', 'senha')
  })

  it('não tem violações do WCAG AA', async () => {
    const { container } = render(
      <>
        <Label htmlFor="senha">Senha</Label>
        <input id="senha" />
      </>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

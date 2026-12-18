import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { TextLink } from './TextLink'
import { checkA11y } from '../../../test/axe'

describe('TextLink', () => {
  it('renderiza um link para o destino informado', () => {
    render(
      <MemoryRouter>
        <TextLink to="/recuperar-senha">Esqueci a senha</TextLink>
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })

  it('não tem violações do WCAG AA (variantes subtle e highlight)', async () => {
    const { container } = render(
      <MemoryRouter>
        <TextLink to="/recuperar-senha">Esqueci a senha</TextLink>
        <TextLink to="/cadastro" variant="highlight">
          Crie seu cadastro!
        </TextLink>
      </MemoryRouter>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

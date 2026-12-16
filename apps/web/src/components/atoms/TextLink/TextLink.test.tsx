import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { TextLink } from './TextLink'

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
})

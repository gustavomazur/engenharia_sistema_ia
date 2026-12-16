import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AuthFooterLink } from './AuthFooterLink'

describe('AuthFooterLink', () => {
  it('exibe o texto de apoio e o link para o destino', () => {
    render(
      <MemoryRouter>
        <AuthFooterLink
          prompt="Ainda não tem conta?"
          linkLabel="Crie seu cadastro!"
          to="/cadastro"
          icon="clipboard"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })
})

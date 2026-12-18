import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AuthFooterLink } from './AuthFooterLink'
import { checkA11y } from '../../../test/axe'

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

  it('suporta o layout em linha', () => {
    render(
      <MemoryRouter>
        <AuthFooterLink
          layout="inline"
          prompt="Já tem conta?"
          linkLabel="Faça seu login!"
          to="/login"
          icon="login"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText('Já tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login')
  })

  it('não tem violações do WCAG AA (layouts stacked e inline)', async () => {
    const { container } = render(
      <MemoryRouter>
        <AuthFooterLink prompt="Ainda não tem conta?" linkLabel="Crie seu cadastro!" to="/cadastro" icon="clipboard" />
        <AuthFooterLink layout="inline" prompt="Já tem conta?" linkLabel="Faça seu login!" to="/login" icon="login" />
      </MemoryRouter>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

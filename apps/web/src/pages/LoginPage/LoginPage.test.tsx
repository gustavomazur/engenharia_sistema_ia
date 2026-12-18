import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LoginPage } from './LoginPage'
import { checkA11y } from '../../test/axe'

describe('LoginPage', () => {
  function renderPage() {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )
  }

  it('monta a página de login completa', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /programa/ })).toHaveAttribute(
      'src',
      '/banners/login-1008.webp',
    )
    expect(document.title).toBe('Login | Code Connect')
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })

  it('processa o envio do formulário', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})
    renderPage()

    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(info).toHaveBeenCalledWith('login', { identifier: 'usuario123', remember: false })
    info.mockRestore()
  })

  it('não tem violações do WCAG AA (inicial e com erros de validação)', async () => {
    renderPage()
    expect(await checkA11y(document.body)).toHaveNoViolations()

    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(await checkA11y(document.body)).toHaveNoViolations()
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LoginPage } from './LoginPage'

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
      '/banner-login.png',
    )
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
})

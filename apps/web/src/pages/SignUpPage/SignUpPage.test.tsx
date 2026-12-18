import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { SignUpPage } from './SignUpPage'
import { checkA11y } from '../../test/axe'

describe('SignUpPage', () => {
  function renderPage() {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>,
    )
  }

  it('monta a página de cadastro completa', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 1, name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByText('Olá! Preencha seus dados.')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /programando/ })).toHaveAttribute(
      'src',
      '/banners/cadastro-1008.webp',
    )
    expect(document.title).toBe('Cadastro | Code Connect')
    expect(screen.getByRole('button', { name: 'Gmail' })).toBeInTheDocument()
    expect(screen.getByText('Já tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute(
      'href',
      '/login',
    )
  })

  it('processa o envio do formulário', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})
    renderPage()

    await userEvent.type(screen.getByLabelText('Nome'), 'Ana Souza')
    await userEvent.type(screen.getByLabelText('Email'), 'ana@exemplo.com')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(info).toHaveBeenCalledWith('cadastro', {
      name: 'Ana Souza',
      email: 'ana@exemplo.com',
      remember: false,
    })
    info.mockRestore()
  })

  it('não tem violações do WCAG AA (inicial e com erros de validação)', async () => {
    renderPage()
    expect(await checkA11y(document.body)).toHaveNoViolations()

    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))
    expect(await checkA11y(document.body)).toHaveNoViolations()
  })
})

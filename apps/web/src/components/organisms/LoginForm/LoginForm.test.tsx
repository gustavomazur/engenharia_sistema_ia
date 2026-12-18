import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LoginForm } from './LoginForm'
import { checkA11y } from '../../../test/axe'

function renderForm(onSubmit = vi.fn()) {
  render(
    <MemoryRouter>
      <LoginForm onSubmit={onSubmit} />
    </MemoryRouter>,
  )
  return onSubmit
}

describe('LoginForm', () => {
  it('envia os dados preenchidos', async () => {
    const onSubmit = renderForm()

    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'usuario123')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(onSubmit).toHaveBeenCalledWith({
      identifier: 'usuario123',
      password: 'segredo',
      remember: true,
    })
  })

  it('mostra erros e não envia quando os campos estão vazios', async () => {
    const onSubmit = renderForm()

    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(screen.getByText('Informe seu email ou usuário.')).toBeInTheDocument()
    expect(screen.getByText('Informe sua senha.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('exibe o link de recuperação de senha', () => {
    renderForm()
    expect(screen.getByRole('link', { name: 'Esqueci a senha' })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })

  it('não tem violações do WCAG AA (inicial e com erros de validação)', async () => {
    renderForm()
    expect(await checkA11y(document.body)).toHaveNoViolations()

    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(await checkA11y(document.body)).toHaveNoViolations()
  })
})

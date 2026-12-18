import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormField } from './FormField'
import { checkA11y } from '../../../test/axe'

describe('FormField', () => {
  it('associa o rótulo ao campo e aceita digitação', async () => {
    render(<FormField label="Email ou usuário" />)
    const input = screen.getByLabelText('Email ou usuário')
    await userEvent.type(input, 'usuario123')
    expect(input).toHaveValue('usuario123')
  })

  it('exibe a mensagem de erro e marca o campo como inválido', () => {
    render(<FormField label="Senha" type="password" error="Informe a senha" />)
    const input = screen.getByLabelText('Senha')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Informe a senha')
    expect(screen.getByRole('alert')).toHaveTextContent('Informe a senha')
  })

  it('não exibe erro quando não há mensagem', () => {
    render(<FormField label="Senha" />)
    expect(screen.getByLabelText('Senha')).not.toHaveAttribute('aria-invalid')
  })

  it('não tem violações do WCAG AA (normal e com erro)', async () => {
    const { container } = render(
      <>
        <FormField label="Email ou usuário" placeholder="usuario123" />
        <FormField label="Senha" type="password" error="Informe a senha" />
      </>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

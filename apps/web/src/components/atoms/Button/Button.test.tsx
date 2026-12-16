import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('renderiza o texto e é do tipo button por padrão', () => {
    render(<Button>Login</Button>)
    const button = screen.getByRole('button', { name: 'Login' })
    expect(button).toHaveAttribute('type', 'button')
  })

  it('chama onClick ao ser clicado', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Login</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('não chama onClick quando desabilitado', async () => {
    const onClick = vi.fn()
    render(
      <Button onClick={onClick} disabled>
        Login
      </Button>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('renderiza o ícone informado', () => {
    render(<Button icon={<span data-testid="icone" />}>Login</Button>)
    expect(screen.getByTestId('icone')).toBeInTheDocument()
  })
})

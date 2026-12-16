import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('exibe o placeholder', () => {
    render(<Input placeholder="usuario123" />)
    expect(screen.getByPlaceholderText('usuario123')).toBeInTheDocument()
  })

  it('aceita digitação e chama onChange', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="Usuário" onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: 'Usuário' })
    await userEvent.type(input, 'ana')
    expect(input).toHaveValue('ana')
    expect(onChange).toHaveBeenCalledTimes(3)
  })
})

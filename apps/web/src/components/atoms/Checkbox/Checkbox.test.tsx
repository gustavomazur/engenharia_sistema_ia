import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from './Checkbox'
import { checkA11y } from '../../../test/axe'

describe('Checkbox', () => {
  it('alterna ao clicar no rótulo e chama onChange', async () => {
    const onChange = vi.fn()
    render(<Checkbox label="Lembrar-me" onChange={onChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    expect(checkbox).not.toBeChecked()

    await userEvent.click(screen.getByText('Lembrar-me'))
    expect(checkbox).toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('não tem violações do WCAG AA (desmarcado e marcado)', async () => {
    const { container } = render(
      <>
        <Checkbox label="Lembrar-me" />
        <Checkbox label="Aceito os termos" defaultChecked />
      </>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

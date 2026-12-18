import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'
import { checkA11y } from '../../../test/axe'

describe('SocialButton', () => {
  it('renderiza o rótulo e o ícone do provedor', () => {
    const { container } = render(<SocialButton iconSrc="/github.svg" iconWidth={33} iconHeight={32} label="Github" />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    const icon = container.querySelector('img')
    expect(icon).toHaveAttribute('src', '/github.svg')
    expect(icon).toHaveAttribute('width', '33')
    expect(icon).toHaveAttribute('height', '32')
  })

  it('chama onClick ao ser clicado', async () => {
    const onClick = vi.fn()
    render(<SocialButton iconSrc="/gmail.svg" iconWidth={28} iconHeight={28} label="Gmail" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('não tem violações do WCAG AA', async () => {
    const { container } = render(<SocialButton iconSrc="/github.svg" iconWidth={33} iconHeight={32} label="Github" />)
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

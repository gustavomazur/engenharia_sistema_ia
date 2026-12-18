import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialLogin } from './SocialLogin'
import { checkA11y } from '../../../test/axe'

describe('SocialLogin', () => {
  it('exibe o título e os provedores padrão', () => {
    render(<SocialLogin />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Gmail' })).toBeInTheDocument()
  })

  it('informa o provedor escolhido', async () => {
    const onSelect = vi.fn()
    render(<SocialLogin onSelect={onSelect} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onSelect).toHaveBeenCalledWith('google')
  })

  it('não tem violações do WCAG AA', async () => {
    const { container } = render(<SocialLogin />)
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

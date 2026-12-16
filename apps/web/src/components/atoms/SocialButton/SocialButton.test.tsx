import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('renderiza o rótulo e o ícone do provedor', () => {
    const { container } = render(<SocialButton iconSrc="/github.png" label="Github" />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(container.querySelector('img')).toHaveAttribute('src', '/github.png')
  })

  it('chama onClick ao ser clicado', async () => {
    const onClick = vi.fn()
    render(<SocialButton iconSrc="/gmail.png" label="Gmail" onClick={onClick} />)
    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})

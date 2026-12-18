import { render, screen } from '@testing-library/react'
import { Logo } from './Logo'
import { checkA11y } from '../../../test/axe'

describe('Logo', () => {
  it('é decorativo sem título', () => {
    const { container } = render(<Logo />)
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('é exposto como imagem quando recebe título', () => {
    render(<Logo title="Code Connect" />)
    expect(screen.getByRole('img', { name: 'Code Connect' })).toBeInTheDocument()
  })

  it('não tem violações do WCAG AA (decorativo e com título)', async () => {
    const { container } = render(
      <>
        <Logo />
        <Logo title="Code Connect" />
      </>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

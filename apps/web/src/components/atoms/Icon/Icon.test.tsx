import { render, screen } from '@testing-library/react'
import { Icon } from './Icon'
import { checkA11y } from '../../../test/axe'

describe('Icon', () => {
  it('é decorativo (oculto da árvore de acessibilidade) sem título', () => {
    const { container } = render(<Icon name="arrow-right" />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('é exposto como imagem quando recebe título', () => {
    render(<Icon name="clipboard" title="Cadastro" />)
    expect(screen.getByRole('img', { name: 'Cadastro' })).toBeInTheDocument()
  })

  it('não tem violações do WCAG AA (decorativo e com título)', async () => {
    const { container } = render(
      <>
        <Icon name="arrow-right" />
        <Icon name="clipboard" title="Cadastro" />
        <Icon name="login" title="Login" />
      </>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

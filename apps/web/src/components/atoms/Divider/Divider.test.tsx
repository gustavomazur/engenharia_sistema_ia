import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'
import { checkA11y } from '../../../test/axe'

describe('Divider', () => {
  it('exibe o texto central quando informado', () => {
    render(<Divider label="ou entre com outras contas" />)
    expect(screen.getByRole('separator')).toHaveTextContent('ou entre com outras contas')
  })

  it('renderiza uma linha simples sem texto', () => {
    render(<Divider />)
    expect(screen.getByRole('separator')).toBeEmptyDOMElement()
  })

  it('não tem violações do WCAG AA (com e sem texto)', async () => {
    const { container } = render(
      <>
        <Divider label="ou entre com outras contas" />
        <Divider />
      </>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

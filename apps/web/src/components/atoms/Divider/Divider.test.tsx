import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

describe('Divider', () => {
  it('exibe o texto central quando informado', () => {
    render(<Divider label="ou entre com outras contas" />)
    expect(screen.getByRole('separator')).toHaveTextContent('ou entre com outras contas')
  })

  it('renderiza uma linha simples sem texto', () => {
    render(<Divider />)
    expect(screen.getByRole('separator')).toBeEmptyDOMElement()
  })
})

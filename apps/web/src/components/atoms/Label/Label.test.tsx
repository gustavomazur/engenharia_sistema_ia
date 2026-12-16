import { render, screen } from '@testing-library/react'
import { Label } from './Label'

describe('Label', () => {
  it('rotula o campo associado via htmlFor', () => {
    render(
      <>
        <Label htmlFor="senha">Senha</Label>
        <input id="senha" />
      </>,
    )
    expect(screen.getByLabelText('Senha')).toHaveAttribute('id', 'senha')
  })
})

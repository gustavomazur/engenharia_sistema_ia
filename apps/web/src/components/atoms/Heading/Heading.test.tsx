import { render, screen } from '@testing-library/react'
import { Heading } from './Heading'
import { checkA11y } from '../../../test/axe'

describe('Heading', () => {
  it('renderiza um título de nível 1', () => {
    render(<Heading>Login</Heading>)
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
  })

  it('não tem violações do WCAG AA', async () => {
    const { container } = render(<Heading>Login</Heading>)
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

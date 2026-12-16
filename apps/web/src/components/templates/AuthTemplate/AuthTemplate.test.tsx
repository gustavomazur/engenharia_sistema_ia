import { render, screen } from '@testing-library/react'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('renderiza banner, título, subtítulo, conteúdo e rodapé', () => {
    render(
      <AuthTemplate
        bannerSrc="/banner-login.png"
        bannerAlt="Pessoa programando"
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
        footer={<p>rodapé</p>}
      >
        <form aria-label="formulário" />
      </AuthTemplate>,
    )

    expect(screen.getByRole('img', { name: 'Pessoa programando' })).toHaveAttribute(
      'src',
      '/banner-login.png',
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'formulário' })).toBeInTheDocument()
    expect(screen.getByText('rodapé')).toBeInTheDocument()
  })

  it('omite subtítulo e rodapé quando não informados', () => {
    render(
      <AuthTemplate bannerSrc="/b.png" bannerAlt="" title="Cadastro">
        <p>conteúdo</p>
      </AuthTemplate>,
    )
    expect(screen.queryByText('Boas-vindas! Faça seu login.')).not.toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})

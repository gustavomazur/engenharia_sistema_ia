import { render, screen } from '@testing-library/react'
import { AuthTemplate } from './AuthTemplate'
import { checkA11y } from '../../../test/axe'

describe('AuthTemplate', () => {
  it('renderiza banner, título, subtítulo, conteúdo e rodapé', () => {
    render(
      <AuthTemplate
        banner={{ name: 'login', alt: 'Pessoa programando' }}
        metaDescription="Entre na sua conta."
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
        social={<p>social</p>}
        footer={<p>rodapé</p>}
      >
        <form aria-label="formulário" />
      </AuthTemplate>,
    )

    const bannerImage = screen.getByRole('img', { name: 'Pessoa programando' })
    expect(bannerImage).toHaveAttribute('src', '/banners/login-1008.webp')
    expect(bannerImage).toHaveAttribute('width', '1344')
    expect(bannerImage).toHaveAttribute('height', '896')
    expect(bannerImage).toHaveAttribute('fetchpriority', 'high')
    expect(document.querySelector('source[type="image/avif"]')).toHaveAttribute(
      'srcset',
      '/banners/login-672.avif 672w, /banners/login-1008.avif 1008w, /banners/login-1344.avif 1344w',
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'formulário' })).toBeInTheDocument()
    expect(screen.getByText('social')).toBeInTheDocument()
    expect(screen.getByText('rodapé')).toBeInTheDocument()
  })

  it('omite subtítulo e rodapé quando não informados', () => {
    render(
      <AuthTemplate
        banner={{ name: 'cadastro', alt: '' }}
        title="Cadastro"
        metaDescription="Crie sua conta."
      >
        <p>conteúdo</p>
      </AuthTemplate>,
    )
    expect(screen.queryByText('Boas-vindas! Faça seu login.')).not.toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })

  it('define o título e a descrição da página', () => {
    render(
      <AuthTemplate
        banner={{ name: 'cadastro', alt: '' }}
        title="Cadastro"
        metaDescription="Crie sua conta."
      >
        <p>conteúdo</p>
      </AuthTemplate>,
    )
    expect(document.title).toBe('Cadastro | Code Connect')
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Crie sua conta.',
    )
  })

  it('não tem violações do WCAG AA', async () => {
    const { container } = render(
      <AuthTemplate
        banner={{ name: 'login', alt: 'Pessoa programando' }}
        metaDescription="Entre na sua conta."
        title="Login"
        subtitle="Boas-vindas! Faça seu login."
        social={<p>social</p>}
        footer={<p>rodapé</p>}
      >
        <form aria-label="formulário" />
      </AuthTemplate>,
    )
    expect(await checkA11y(container)).toHaveNoViolations()
  })
})

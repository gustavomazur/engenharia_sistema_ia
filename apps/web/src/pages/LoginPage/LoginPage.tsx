import { LoginForm, type LoginFormValues } from '../../components/organisms/LoginForm'
import { AuthFooterLink } from '../../components/molecules/AuthFooterLink'
import { SocialLogin } from '../../components/molecules/SocialLogin'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

export function LoginPage() {
  // TODO: integrar com a API de autenticação.
  function handleLogin(values: LoginFormValues) {
    console.info('login', { identifier: values.identifier, remember: values.remember })
  }

  function handleSocialLogin(providerId: string) {
    console.info('login social', providerId)
  }

  return (
    <AuthTemplate
      banner={{
        name: 'login',
        alt: 'Pessoa sorrindo enquanto programa em um ambiente com telas iluminadas em verde',
        position: '52% center',
      }}
      title="Login"
      metaDescription="Entre na sua conta Code Connect para acessar a comunidade de desenvolvedores."
      subtitle="Boas-vindas! Faça seu login."
      social={<SocialLogin onSelect={handleSocialLogin} />}
      footer={
        <AuthFooterLink
          prompt="Ainda não tem conta?"
          linkLabel="Crie seu cadastro!"
          to="/cadastro"
          icon="clipboard"
        />
      }
    >
      <LoginForm onSubmit={handleLogin} />
    </AuthTemplate>
  )
}

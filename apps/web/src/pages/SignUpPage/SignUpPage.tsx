import { AuthFooterLink } from '../../components/molecules/AuthFooterLink'
import { SocialLogin } from '../../components/molecules/SocialLogin'
import { SignUpForm, type SignUpFormValues } from '../../components/organisms/SignUpForm'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

export function SignUpPage() {
  // TODO: integrar com a API de cadastro.
  function handleSignUp(values: SignUpFormValues) {
    console.info('cadastro', { name: values.name, email: values.email, remember: values.remember })
  }

  function handleSocialSignUp(providerId: string) {
    console.info('cadastro social', providerId)
  }

  return (
    <AuthTemplate
      banner={{
        name: 'cadastro',
        alt: 'Pessoa de óculos programando em um notebook, cercada por telas com vídeos em tons de verde',
        position: '60% center',
      }}
      title="Cadastro"
      metaDescription="Crie sua conta Code Connect e participe da comunidade de desenvolvedores."
      subtitle="Olá! Preencha seus dados."
      social={<SocialLogin onSelect={handleSocialSignUp} />}
      footer={
        <AuthFooterLink
          layout="inline"
          prompt="Já tem conta?"
          linkLabel="Faça seu login!"
          to="/login"
          icon="login"
        />
      }
    >
      <SignUpForm onSubmit={handleSignUp} />
    </AuthTemplate>
  )
}

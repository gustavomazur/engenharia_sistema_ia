import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Icon } from '../../atoms/Icon'
import { TextLink } from '../../atoms/TextLink'
import { FormField } from '../../molecules/FormField'

export type LoginFormValues = {
  identifier: string
  password: string
  remember: boolean
}

type LoginFormErrors = Partial<Record<'identifier' | 'password', string>>

export type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => void
  forgotPasswordTo?: string
  isSubmitting?: boolean
}

function validate({ identifier, password }: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {}
  if (!identifier.trim()) errors.identifier = 'Informe seu email ou usuário.'
  if (!password) errors.password = 'Informe sua senha.'
  return errors
}

export function LoginForm({
  onSubmit,
  forgotPasswordTo = '/recuperar-senha',
  isSubmitting = false,
}: LoginFormProps) {
  const [values, setValues] = useState<LoginFormValues>({
    identifier: '',
    password: '',
    remember: false,
  })
  const [errors, setErrors] = useState<LoginFormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FormField
        label="Email ou usuário"
        name="identifier"
        autoComplete="username"
        placeholder="usuario123"
        value={values.identifier}
        error={errors.identifier}
        onChange={(event) => setValues({ ...values, identifier: event.target.value })}
      />
      <div className="flex flex-col gap-2">
        <FormField
          label="Senha"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="******"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues({ ...values, password: event.target.value })}
        />
        <div className="flex items-center justify-between gap-4">
          <Checkbox
            label="Lembrar-me"
            name="remember"
            checked={values.remember}
            onChange={(event) => setValues({ ...values, remember: event.target.checked })}
          />
          <TextLink to={forgotPasswordTo}>Esqueci a senha</TextLink>
        </div>
      </div>
      <Button
        type="submit"
        disabled={isSubmitting}
        icon={<Icon name="arrow-right" />}
        className="mt-6"
      >
        Login
      </Button>
    </form>
  )
}

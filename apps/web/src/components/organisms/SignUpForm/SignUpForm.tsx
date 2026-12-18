import { useState, type FormEvent } from 'react'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Icon } from '../../atoms/Icon'
import { FormField } from '../../molecules/FormField'

export type SignUpFormValues = {
  name: string
  email: string
  password: string
  remember: boolean
}

type SignUpFormErrors = Partial<Record<'name' | 'email' | 'password', string>>

export type SignUpFormProps = {
  onSubmit: (values: SignUpFormValues) => void
  isSubmitting?: boolean
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate({ name, email, password }: SignUpFormValues): SignUpFormErrors {
  const errors: SignUpFormErrors = {}
  if (!name.trim()) errors.name = 'Informe seu nome.'
  if (!email.trim()) errors.email = 'Informe seu email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Informe um email válido.'
  if (!password) errors.password = 'Informe uma senha.'
  return errors
}

export function SignUpForm({ onSubmit, isSubmitting = false }: SignUpFormProps) {
  const [values, setValues] = useState<SignUpFormValues>({
    name: '',
    email: '',
    password: '',
    remember: false,
  })
  const [errors, setErrors] = useState<SignUpFormErrors>({})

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
        label="Nome"
        name="name"
        autoComplete="name"
        placeholder="Nome completo"
        value={values.name}
        error={errors.name}
        onChange={(event) => setValues({ ...values, name: event.target.value })}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Digite seu email"
        value={values.email}
        error={errors.email}
        onChange={(event) => setValues({ ...values, email: event.target.value })}
      />
      <div className="flex flex-col gap-2">
        <FormField
          label="Senha"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="******"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues({ ...values, password: event.target.value })}
        />
        <Checkbox
          label="Lembrar-me"
          name="remember"
          checked={values.remember}
          onChange={(event) => setValues({ ...values, remember: event.target.checked })}
        />
      </div>
      <Button
        type="submit"
        disabled={isSubmitting}
        icon={<Icon name="arrow-right" />}
        className="mt-4"
      >
        Cadastrar
      </Button>
    </form>
  )
}

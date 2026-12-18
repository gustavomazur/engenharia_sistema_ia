import { useId } from 'react'
import { Input, type InputProps } from '../../atoms/Input'
import { Label } from '../../atoms/Label'

export type FormFieldProps = InputProps & {
  label: string
  error?: string
}

export function FormField({ label, error, id, className = '', ...inputProps }: FormFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

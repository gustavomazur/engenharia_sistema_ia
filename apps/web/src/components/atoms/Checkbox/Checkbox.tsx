import { useId, type ComponentProps } from 'react'

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
}

export function Checkbox({ label, id, className = '', ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <input
        id={inputId}
        type="checkbox"
        className="size-5 cursor-pointer rounded accent-primary"
        {...props}
      />
      <label htmlFor={inputId} className="cursor-pointer text-muted">
        {label}
      </label>
    </div>
  )
}

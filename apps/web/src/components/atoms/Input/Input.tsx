import type { ComponentProps } from 'react'

export type InputProps = ComponentProps<'input'>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded bg-field px-4 py-2 text-sm leading-normal text-surface placeholder:text-surface focus-visible:outline-2 focus-visible:outline-primary aria-invalid:outline-2 aria-invalid:outline-danger ${className}`}
      {...props}
    />
  )
}

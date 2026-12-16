import type { ComponentProps } from 'react'

export type InputProps = ComponentProps<'input'>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`h-10 w-full rounded bg-input px-4 text-base text-surface placeholder:text-surface/70 focus-visible:outline-2 focus-visible:outline-primary aria-invalid:outline-2 aria-invalid:outline-danger ${className}`}
      {...props}
    />
  )
}

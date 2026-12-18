import type { ComponentProps } from 'react'

export type LabelProps = ComponentProps<'label'>

export function Label({ className = '', ...props }: LabelProps) {
  return (
    <label className={`block text-lg leading-normal text-offwhite ${className}`} {...props} />
  )
}

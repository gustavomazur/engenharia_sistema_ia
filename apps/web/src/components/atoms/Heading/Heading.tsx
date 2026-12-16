import type { ComponentProps } from 'react'

export type HeadingProps = ComponentProps<'h1'>

export function Heading({ className = '', ...props }: HeadingProps) {
  return (
    <h1
      className={`text-[2rem] leading-tight font-semibold text-offwhite ${className}`}
      {...props}
    />
  )
}

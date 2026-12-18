import type { ComponentProps } from 'react'

export type HeadingProps = ComponentProps<'h1'>

export function Heading({ className = '', ...props }: HeadingProps) {
  return (
    <h1
      className={`text-2xl leading-normal font-semibold lg:text-3xl text-offwhite ${className}`}
      {...props}
    />
  )
}

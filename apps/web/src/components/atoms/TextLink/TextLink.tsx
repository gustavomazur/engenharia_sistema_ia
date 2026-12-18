import { Link, type LinkProps } from 'react-router'

export type TextLinkVariant = 'subtle' | 'highlight'

export type TextLinkProps = LinkProps & {
  variant?: TextLinkVariant
}

const variants: Record<TextLinkVariant, string> = {
  subtle: 'gap-2 text-sm leading-normal text-offwhite underline underline-offset-2 hover:text-primary',
  highlight: 'gap-3 text-lg leading-normal text-primary hover:underline underline-offset-4',
}

export function TextLink({ variant = 'subtle', className = '', ...props }: TextLinkProps) {
  return (
    <Link
      className={`inline-flex items-center rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

import { Link, type LinkProps } from 'react-router'

export type TextLinkVariant = 'subtle' | 'highlight'

export type TextLinkProps = LinkProps & {
  variant?: TextLinkVariant
}

const variants: Record<TextLinkVariant, string> = {
  subtle: 'text-offwhite underline underline-offset-2 hover:text-primary',
  highlight: 'text-lg text-primary hover:underline underline-offset-4',
}

export function TextLink({ variant = 'subtle', className = '', ...props }: TextLinkProps) {
  return (
    <Link
      className={`inline-flex items-center gap-2 rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

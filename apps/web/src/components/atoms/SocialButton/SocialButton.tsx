import type { ButtonHTMLAttributes } from 'react'

export type SocialButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> & {
  iconSrc: string
  iconWidth: number
  iconHeight: number
  label: string
}

export function SocialButton({
  iconSrc,
  iconWidth,
  iconHeight,
  label,
  type = 'button',
  className = '',
  ...props
}: SocialButtonProps) {
  return (
    <button
      type={type}
      className={`flex cursor-pointer flex-col items-center gap-1 rounded p-1 text-xs leading-normal text-offwhite transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-primary ${className}`}
      {...props}
    >
      <img src={iconSrc} alt="" width={iconWidth} height={iconHeight} />
      {label}
    </button>
  )
}

import type { ReactNode, SVGProps } from 'react'

export type IconName = 'arrow-right' | 'clipboard'

const paths: Record<IconName, ReactNode> = {
  'arrow-right': (
    <path
      d="M5 12h14m-6-6 6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  clipboard: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M9 2a1 1 0 0 0-1 1v1H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V3a1 1 0 0 0-1-1H9Zm1 2h4v2h-4V4Zm-2 7a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H9a1 1 0 0 1-1-1Zm1 3a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H9Z"
    />
  ),
}

export type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
  /** Texto acessível. Sem ele o ícone é tratado como decorativo. */
  title?: string
}

export function Icon({ name, title, className = 'size-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {paths[name]}
    </svg>
  )
}

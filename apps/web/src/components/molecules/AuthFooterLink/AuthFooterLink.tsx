import { Icon, type IconName } from '../../atoms/Icon'
import { TextLink } from '../../atoms/TextLink'

export type AuthFooterLinkProps = {
  /** Texto de apoio acima do link (ex.: "Ainda não tem conta?"). */
  prompt: string
  linkLabel: string
  to: string
  icon?: IconName
}

export function AuthFooterLink({ prompt, linkLabel, to, icon }: AuthFooterLinkProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-offwhite">{prompt}</p>
      <TextLink to={to} variant="highlight">
        {linkLabel}
        {icon && <Icon name={icon} className="size-6" />}
      </TextLink>
    </div>
  )
}

import { Icon, type IconName } from '../../atoms/Icon'
import { TextLink } from '../../atoms/TextLink'

/**
 * - `stacked`: texto de apoio acima do link, centralizados (Login).
 * - `inline`: texto e link lado a lado, alinhados à esquerda; empilha no mobile (Cadastro).
 */
export type AuthFooterLinkLayout = 'stacked' | 'inline'

export type AuthFooterLinkProps = {
  /** Texto de apoio junto ao link (ex.: "Ainda não tem conta?"). */
  prompt: string
  linkLabel: string
  to: string
  icon?: IconName
  layout?: AuthFooterLinkLayout
}

const layouts: Record<AuthFooterLinkLayout, { wrapper: string; prompt: string }> = {
  stacked: {
    wrapper: 'flex flex-col items-center gap-2',
    prompt: 'text-sm leading-normal',
  },
  inline: {
    wrapper: 'flex flex-col items-start md:flex-row md:items-center md:gap-2',
    prompt: 'text-lg leading-normal',
  },
}

export function AuthFooterLink({
  prompt,
  linkLabel,
  to,
  icon,
  layout = 'stacked',
}: AuthFooterLinkProps) {
  const styles = layouts[layout]

  return (
    <div className={styles.wrapper}>
      <p className={`text-offwhite ${styles.prompt}`}>{prompt}</p>
      <TextLink to={to} variant="highlight">
        {linkLabel}
        {icon && <Icon name={icon} className="size-6" />}
      </TextLink>
    </div>
  )
}

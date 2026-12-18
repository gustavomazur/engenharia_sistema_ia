import { Divider } from '../../atoms/Divider'
import { SocialButton } from '../../atoms/SocialButton'
import { defaultSocialProviders, type SocialProvider } from './providers'

export type SocialLoginProps = {
  title?: string
  providers?: SocialProvider[]
  onSelect?: (providerId: string) => void
}

export function SocialLogin({
  title = 'ou entre com outras contas',
  providers = defaultSocialProviders,
  onSelect,
}: SocialLoginProps) {
  return (
    <section aria-label={title} className="flex flex-col items-center gap-2">
      <Divider label={title} className="w-full" />
      <ul className="flex gap-6">
        {providers.map((provider) => (
          <li key={provider.id}>
            <SocialButton
              iconSrc={provider.iconSrc}
              iconWidth={provider.iconWidth}
              iconHeight={provider.iconHeight}
              label={provider.label}
              onClick={() => onSelect?.(provider.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

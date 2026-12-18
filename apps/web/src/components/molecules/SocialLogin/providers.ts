export type SocialProvider = {
  id: string
  label: string
  iconSrc: string
  /** Dimensões intrínsecas do ícone (evitam deslocamento de layout). */
  iconWidth: number
  iconHeight: number
}

export const defaultSocialProviders: SocialProvider[] = [
  { id: 'github', label: 'Github', iconSrc: '/github.svg', iconWidth: 33, iconHeight: 32 },
  { id: 'google', label: 'Gmail', iconSrc: '/gmail.svg', iconWidth: 28, iconHeight: 28 },
]

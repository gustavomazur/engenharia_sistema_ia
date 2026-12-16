export type SocialProvider = {
  id: string
  label: string
  iconSrc: string
}

export const defaultSocialProviders: SocialProvider[] = [
  { id: 'github', label: 'Github', iconSrc: '/github.png' },
  { id: 'google', label: 'Gmail', iconSrc: '/gmail.png' },
]

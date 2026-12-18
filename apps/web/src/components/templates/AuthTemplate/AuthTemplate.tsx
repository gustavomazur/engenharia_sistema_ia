import type { ReactNode } from 'react'
import { Heading } from '../../atoms/Heading'
import { Logo } from '../../atoms/Logo'

export type AuthBanner = {
  /** Nome base das variantes em public/banners (geradas por `pnpm --filter web optimize:images`). */
  name: string
  alt: string
  /** Enquadramento da foto (CSS `object-position`). */
  position?: string
}

export type AuthTemplateProps = {
  banner: AuthBanner
  title: string
  /** Texto da <meta name="description"> da página. */
  metaDescription: string
  subtitle?: string
  /** Formulário principal (login, cadastro...). */
  children: ReactNode
  /** Bloco logo abaixo do formulário (ex.: login social). */
  social?: ReactNode
  /** Rodapé do card (ex.: link para outra página de autenticação). */
  footer?: ReactNode
}

/** Larguras geradas pelo script de otimização (scripts/optimize-images.mjs). */
const BANNER_WIDTHS = [672, 1008, 1344]
/** Largura exibida da foto: a moldura recorta com object-cover, então largura ≈ altura × 1,5. */
const BANNER_SIZES = '(min-width: 1024px) 1008px, (min-width: 768px) 623px, 540px'

function bannerSrcSet(name: string, format: 'avif' | 'webp') {
  return BANNER_WIDTHS.map((width) => `/banners/${name}-${width}.${format} ${width}w`).join(', ')
}

type ChainDecorationProps = {
  /** Os dois elos do símbolo "code connect" (inferior-esquerdo e superior-direito). */
  srcs: [string, string]
  className: string
}

/** Símbolo "code connect" usado como decoração de fundo. */
function ChainDecoration({ srcs: [lower, upper], className }: ChainDecorationProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-clip opacity-30 ${className}`}
    >
      <div className="absolute inset-[25.85%_44.09%_0_0]">
        <img src={lower} alt="" className="absolute inset-0 block size-full max-w-none" />
      </div>
      <div className="absolute inset-[0_0.02%_25.85%_44.09%]">
        <img src={upper} alt="" className="absolute inset-0 block size-full max-w-none" />
      </div>
    </div>
  )
}

export function AuthTemplate({
  banner,
  title,
  metaDescription,
  subtitle,
  children,
  social,
  footer,
}: AuthTemplateProps) {
  return (
    <>
      <title>{`${title} | Code Connect`}</title>
      <meta name="description" content={metaDescription} />
      <div className="relative flex min-h-svh items-start justify-center overflow-hidden bg-page px-4 py-14 md:px-[60px] md:py-20 lg:items-center">
        <ChainDecoration
          srcs={['/decoration/top-left-a.svg', '/decoration/top-left-b.svg']}
          className="top-0 left-0 h-[91px] w-[76px] md:h-[340px] md:w-[285px] lg:-top-[7px] lg:left-[7.4%] lg:h-[487px] lg:w-[407px]"
        />
        <ChainDecoration
          srcs={['/decoration/bottom-right-a.svg', '/decoration/bottom-right-b.svg']}
          className="right-0 bottom-0 h-[92px] w-[77px] md:bottom-14 md:h-[343px] md:w-[288px] lg:right-[7.4%] lg:bottom-0 lg:h-[486px] lg:w-[407px]"
        />

        <main className="relative z-10 flex w-full max-w-[648px] flex-col gap-8 rounded-2xl border border-page bg-surface px-4 py-8 md:rounded-[2rem] md:px-[84px] md:py-14 lg:max-w-[996px] lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:px-[78px]">
          <div className="relative h-[360px] w-full shrink-0 overflow-hidden md:h-[415px] lg:h-auto lg:w-[407px] lg:self-stretch">
            <picture>
              <source type="image/avif" srcSet={bannerSrcSet(banner.name, 'avif')} sizes={BANNER_SIZES} />
              <source type="image/webp" srcSet={bannerSrcSet(banner.name, 'webp')} sizes={BANNER_SIZES} />
              <img
                src={`/banners/${banner.name}-1008.webp`}
                alt={banner.alt}
                width={1344}
                height={896}
                fetchPriority="high"
                decoding="async"
                style={{ objectPosition: banner.position ?? 'center' }}
                className="absolute inset-0 size-full object-cover"
              />
            </picture>
            <div className="absolute inset-x-0 bottom-6 flex justify-center md:bottom-8">
              <Logo />
            </div>
          </div>

          <section className="flex w-full flex-col gap-6 lg:w-[410px] lg:shrink-0 lg:px-8">
            <div className="flex flex-col gap-8">
              <header className="flex flex-col gap-6">
                <Heading>{title}</Heading>
                {subtitle && (
                  <p className="text-xl leading-normal text-offwhite">{subtitle}</p>
                )}
              </header>
              {children}
              {social}
            </div>
            {footer}
          </section>
        </main>
      </div>
    </>
  )
}

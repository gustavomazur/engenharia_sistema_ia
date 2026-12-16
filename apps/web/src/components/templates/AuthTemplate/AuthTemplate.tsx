import type { ReactNode } from 'react'
import { Heading } from '../../atoms/Heading'

export type AuthTemplateProps = {
  bannerSrc: string
  bannerAlt: string
  title: string
  subtitle?: string
  /** Formulário principal (login, cadastro...). */
  children: ReactNode
  /** Conteúdo abaixo do formulário (login social, link para outra página). */
  footer?: ReactNode
}

/** Elos entrelaçados do logo "code connect", usados como decoração de fundo. */
function ChainDecoration({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 410 480"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute text-decoration ${className}`}
    >
      <rect x="22" y="142" width="182" height="316" rx="91" stroke="currentColor" strokeWidth="44" />
      <rect x="202" y="22" width="182" height="316" rx="91" stroke="currentColor" strokeWidth="44" />
    </svg>
  )
}

export function AuthTemplate({
  bannerSrc,
  bannerAlt,
  title,
  subtitle,
  children,
  footer,
}: AuthTemplateProps) {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-page px-4 py-10">
      <ChainDecoration className="-top-5 left-[7%] w-[22%] min-w-40" />
      <ChainDecoration className="right-[7%] -bottom-10 w-[22%] min-w-40" />

      <main className="relative z-10 flex w-full max-w-[62rem] gap-16 rounded-[2rem] bg-surface px-6 py-10 sm:px-12 md:py-14 lg:px-20">
        <img
          src={bannerSrc}
          alt={bannerAlt}
          className="hidden w-[25.5rem] shrink-0 self-stretch object-cover md:block"
        />

        <section className="mx-auto flex w-full max-w-80 flex-col gap-8 md:mx-0">
          <header className="flex flex-col gap-6">
            <Heading>{title}</Heading>
            {subtitle && <p className="text-[1.375rem] text-offwhite">{subtitle}</p>}
          </header>
          {children}
          {footer && <div className="flex flex-col gap-8">{footer}</div>}
        </section>
      </main>
    </div>
  )
}

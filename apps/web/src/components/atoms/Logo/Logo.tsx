export type LogoProps = {
  /** Texto acessível. Sem ele o logo é tratado como decorativo. */
  title?: string
  className?: string
}

/** Logo "code connect": dois elos verdes + marca nominativa, nas proporções do Figma. */
export function Logo({ title, className = '' }: LogoProps) {
  return (
    <div
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`relative h-10 w-[127.258px] shrink-0 overflow-clip ${className}`}
    >
      <div className="absolute inset-[35.48%_88.04%_6.09%_0]">
        <img src="/logo/link-bottom.svg" alt="" className="absolute inset-0 block size-full max-w-none" />
      </div>
      <div className="absolute inset-[15.11%_78.6%_26.47%_9.43%]">
        <img src="/logo/link-top.svg" alt="" className="absolute inset-0 block size-full max-w-none" />
      </div>
      <div className="absolute inset-[0_0_0_26.88%]">
        <img src="/logo/wordmark.svg" alt="" className="absolute inset-0 block size-full max-w-none" />
      </div>
    </div>
  )
}

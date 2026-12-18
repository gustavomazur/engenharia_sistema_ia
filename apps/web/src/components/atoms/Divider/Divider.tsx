export type DividerProps = {
  /** Texto opcional exibido no centro da linha. */
  label?: string
  className?: string
}

export function Divider({ label, className = '' }: DividerProps) {
  if (!label) {
    return <hr className={`border-offwhite ${className}`} />
  }

  return (
    <div role="separator" className={`flex items-center gap-4 ${className}`}>
      <span aria-hidden="true" className="h-px flex-1 bg-offwhite" />
      <span className="text-sm leading-normal text-offwhite">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-offwhite" />
    </div>
  )
}

import { useId, type ComponentProps } from 'react'

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
}

export function Checkbox({ label, id, className = '', ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="relative grid size-7 shrink-0 place-items-center">
        <input
          id={inputId}
          type="checkbox"
          className="peer size-full cursor-pointer appearance-none rounded border-2 border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          {...props}
        />
        <img
          src="/icons/check.svg"
          alt=""
          width={16}
          height={16}
          className="pointer-events-none absolute opacity-0 peer-checked:opacity-100"
        />
      </span>
      <label htmlFor={inputId} className="cursor-pointer text-sm leading-normal text-muted">
        {label}
      </label>
    </div>
  )
}

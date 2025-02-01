import { cn } from '@/lib/utils'

interface Props {
  label: string
  checked: boolean
  className?: string
  onChange: () => void
}

export const SquareCheckButton = ({ label, checked, className, onChange }: Props) => {
  return (
    <button
      className={cn(
        'text-sm border border-stone-200 rounded-sm',
        checked && 'text-primary font-bold border-stone-500 bg-stone-100',
        className,
      )}
      onClick={onChange}
    >
      {label}
    </button>
  )
}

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
        'text-sm text-slate-500 border border-slate-300 rounded-sm',
        checked && 'text-primary font-bold border-slate-500 bg-slate-100',
        className,
      )}
      onClick={onChange}
    >
      {label}
    </button>
  )
}

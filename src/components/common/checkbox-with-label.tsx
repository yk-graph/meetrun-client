'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

interface CheckboxWithLabelProps {
  value: string
  checked: boolean
  handleChangeValue: (value: string) => void
  spaceSize?: 'sm' | 'md' | 'lg'
}

export const CheckboxWithLabel = ({ value, checked, handleChangeValue, spaceSize = 'sm' }: CheckboxWithLabelProps) => {
  return (
    <div
      className={cn(
        'flex items-center gap-x-2 h-5',
        spaceSize === 'sm' && 'w-20',
        spaceSize === 'md' && 'w-28',
        spaceSize === 'lg' && 'w-36'
      )}
    >
      <Checkbox id={value} checked={checked} onCheckedChange={() => handleChangeValue(value)} />
      <label htmlFor={value}>{value}</label>
    </div>
  )
}

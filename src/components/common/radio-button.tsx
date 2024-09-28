'use client'

import { FormControl, FormItem, FormLabel } from '@/components/ui/form'
import { RadioGroupItem } from '@/components/ui/radio-group'

interface RadioButtonProps {
  value: string
  label?: string
  widthSize?: 'w-20' | 'w-24' | 'w-28' | 'w-32' | 'w-36' | 'w-40'
}

export const RadioButton = ({ value, label, widthSize = 'w-20' }: RadioButtonProps) => {
  return (
    <FormItem className={`flex items-center space-x-2 space-y-0 ${widthSize}`}>
      <FormControl>
        <RadioGroupItem value={value} />
      </FormControl>
      <FormLabel className="text-base">{label || value}</FormLabel>
    </FormItem>
  )
}

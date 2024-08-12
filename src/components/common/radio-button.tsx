'use client'

import { FormControl, FormItem, FormLabel } from '@/components/ui/form'
import { RadioGroupItem } from '@/components/ui/radio-group'

interface RadioButtonProps {
  value: string
}

export const RadioButton = ({ value }: RadioButtonProps) => {
  return (
    <FormItem className="flex items-center space-x-2 space-y-0 w-20">
      <FormControl>
        <RadioGroupItem value={value} />
      </FormControl>
      <FormLabel className="text-base">{value}</FormLabel>
    </FormItem>
  )
}

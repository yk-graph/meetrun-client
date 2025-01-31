'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'

interface Props<T extends FieldValues> {
  name: Path<T>
  label?: string
  placeholder?: string
  rows?: number
  description?: string
  disabled?: boolean
}

export const TextareaInput = <T extends FieldValues>({
  name,
  label,
  placeholder,
  rows = 4,
  description,
  disabled = false,
}: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <Textarea placeholder={placeholder} rows={rows} {...field} disabled={disabled} />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

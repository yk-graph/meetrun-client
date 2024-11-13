'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Password } from '@/components/ui/password'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  placeholder?: string
  description?: string
}

export const PasswordInput = <T extends FieldValues>({ name, label, placeholder, description }: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Password placeholder={placeholder} {...field} />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

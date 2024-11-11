'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  type?: 'text' | 'email' | 'password'
  placeholder?: string
}

export const TextInput = <T extends FieldValues>({ name, label, placeholder, type = 'text' }: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input placeholder={placeholder} type={type} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

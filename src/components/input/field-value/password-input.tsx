'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Password } from '@/components/ui/password'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  placeholder?: string
  description?: string
  required?: boolean
}

export const PasswordInput = <T extends FieldValues>({ name, label, placeholder, description, required }: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && required ? (
            <FormLabel>
              {label}
              <span className="text-red-500 pl-0.5">*</span>
            </FormLabel>
          ) : (
            <FormLabel>{label}</FormLabel>
          )}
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

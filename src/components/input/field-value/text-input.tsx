'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface Props<T extends FieldValues> {
  name: Path<T>
  label?: string
  type?: 'text' | 'email' | 'number'
  step?: number
  placeholder?: string
  description?: string
  disabled?: boolean
  required?: boolean
}

export const TextInput = <T extends FieldValues>({
  name,
  label,
  type = 'text',
  step,
  placeholder,
  description,
  disabled = false,
  required = false,
}: Props<T>) => {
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
            <Input placeholder={placeholder} type={type} step={step} {...field} disabled={disabled} />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

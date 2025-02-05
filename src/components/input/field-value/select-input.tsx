'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SelectOptionType } from '@/types'

interface Props<T extends FieldValues> {
  name: Path<T>
  label?: string
  placeholder?: string
  description?: string
  disabled?: boolean
  required?: boolean
  defaultValues?: string
  items: SelectOptionType[]
}

export const SelectInput = <T extends FieldValues>({
  name,
  label,
  placeholder,
  description,
  disabled,
  required,
  defaultValues,
  items,
}: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="w-full">
          {label && required ? (
            <FormLabel>
              {label}
              <span className="text-red-500 pl-0.5">*</span>
            </FormLabel>
          ) : (
            <FormLabel>{label}</FormLabel>
          )}
          <Select onValueChange={field.onChange} defaultValue={defaultValues} disabled={disabled}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { GridContainer } from '@/components/container'
import { Checkbox } from '@/components/ui/checkbox'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { SelectOptionType } from '@/types'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  description?: string
  items: SelectOptionType[]
}

export const SelectCheckboxInput = <T extends FieldValues>({ name, label, description, items }: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={() => (
        <FormItem>
          <div className="mb-4">
            <FormLabel>{label}</FormLabel>
            {description && <FormDescription>{description}</FormDescription>}
          </div>

          <div className="flex flex-wrap gap-y-4 gap-x-6">
            {items.map((item) => (
              <FormField
                key={item.value}
                control={control}
                name={name}
                render={({ field }) => {
                  return (
                    <FormItem key={item.value} className="flex flex-row items-center space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value?.includes(item.value)}
                          onCheckedChange={(checked) => {
                            return checked
                              ? field.onChange([...field.value, item.value])
                              : field.onChange(field.value?.filter((value: string) => value !== item.value))
                          }}
                        />
                      </FormControl>
                      <FormLabel className="text-sm font-normal">{item.label}</FormLabel>
                    </FormItem>
                  )
                }}
              />
            ))}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

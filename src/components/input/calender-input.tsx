'use client'

import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { CalendarIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  description?: string
  toDate?: Date
}

export const CalenderInput = <T extends FieldValues>({ name, label, description, toDate }: Props<T>) => {
  const { control } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={'outline'}
                  className={cn('w-full pl-3 text-left', !field.value && 'text-muted-foreground')}
                >
                  {field.value ? format(field.value, 'yyyy/MM/dd') : <span>選択してください</span>}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                locale={ja} // Tips: date-fns/locale から ja をインポートして指定する
                ISOWeek={true} // Tips: 月曜始まりにする場合は true を指定する
                selected={field.value}
                onSelect={field.onChange}
                disabled={(date) => date <= new Date()} // Tips: 今日以前の日付を選択不可にする
                toDate={toDate} // Tips: 範囲を指定する場合は toDate にDate型の日付を指定する
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

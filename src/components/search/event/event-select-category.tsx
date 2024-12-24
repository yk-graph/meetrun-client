'use client'

import { Category } from '@prisma/client'

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PROGRAM_CATEGORY } from '@/constants'
import { useEventModal } from '@/stores'

export const EventSelectCategory = () => {
  const { category, setCategory } = useEventModal()

  const handleOnChange = (value: string) => {
    setCategory(value as Category)
  }

  return (
    <Select onValueChange={handleOnChange} defaultValue={category}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="カテゴリーを選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.entries(PROGRAM_CATEGORY).map(([key, value]) => (
            <SelectItem key={key} value={key}>
              {value}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

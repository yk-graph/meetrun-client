'use client'

import { Age } from '@prisma/client'

import { useUserModal } from '@/stores'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AGE } from '@/constants'

export const UserAgeSelect = () => {
  const { ageKey, age, setAge } = useUserModal()

  const handleOnChange = (value: Age) => {
    setAge(value)
  }

  return (
    <Select key={ageKey} onValueChange={handleOnChange} defaultValue={age}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="年齢を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.entries(AGE).map(([key, value]) => (
            <SelectItem key={key} value={key}>
              {value}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

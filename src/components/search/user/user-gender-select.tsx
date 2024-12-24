'use client'

import { Gender } from '@prisma/client'

import { useUserModal } from '@/stores'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GENDER } from '@/constants'

export const UserGenderSelect = () => {
  const { genderKey, gender, setGender } = useUserModal()

  const handleOnChange = (value: Gender) => {
    setGender(value)
  }

  return (
    <Select key={genderKey} onValueChange={handleOnChange} defaultValue={gender}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="性別を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.entries(GENDER).map(([key, value]) => (
            <SelectItem key={key} value={key}>
              {value}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

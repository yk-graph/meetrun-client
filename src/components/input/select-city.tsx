'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CITY } from '@/constants'

interface SelectCityProps {
  prefectureId?: string | undefined
  cityId: string | undefined
  setCityId: (time: string | undefined) => void
}

const SelectCity = ({ prefectureId, cityId, setCityId }: SelectCityProps) => {
  return prefectureId ? (
    <Select onValueChange={setCityId} defaultValue={cityId}>
      <SelectTrigger className="w-40">
        <SelectValue placeholder="市区町村を選択" />
      </SelectTrigger>
      <SelectContent>
        {CITY.filter((city) => city.prefectureId === Number(prefectureId)).map((options) => (
          <SelectItem key={options.id} value={options.id.toString()}>
            {options.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ) : (
    <Select disabled>
      <SelectTrigger className="w-40">
        <SelectValue placeholder="市区町村を選択" />
      </SelectTrigger>
    </Select>
  )
}

export default SelectCity

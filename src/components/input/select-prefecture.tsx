'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PREFECTURE } from '@/constants'

interface SelectPrefectureProps {
  prefectureId: string | undefined
  setPrefectureId: (time: string | undefined) => void
}

const SelectPrefecture = ({ prefectureId, setPrefectureId }: SelectPrefectureProps) => {
  return (
    <Select onValueChange={setPrefectureId} defaultValue={prefectureId}>
      <SelectTrigger className="w-40">
        <SelectValue placeholder="都道府県を選択" />
      </SelectTrigger>
      <SelectContent>
        {PREFECTURE.map((options) => (
          <SelectItem key={options.id} value={options.id.toString()}>
            {options.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default SelectPrefecture

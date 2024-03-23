'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { generateTimes } from '@/utils'

interface SelectTimeProps {
  time: string | undefined
  setTime: (time: string | undefined) => void
}

const SelectTime = ({ time, setTime }: SelectTimeProps) => {
  const timeOptions = generateTimes()

  return (
    <Select onValueChange={setTime} defaultValue={time}>
      <SelectTrigger className="w-40">
        <SelectValue placeholder="時間を選択" />
      </SelectTrigger>
      <SelectContent>
        {timeOptions.map((timeOption) => (
          <SelectItem key={timeOption} value={timeOption}>
            {timeOption}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default SelectTime

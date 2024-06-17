'use client'

import { memo } from 'react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { generateTimes } from '@/utils'

interface SelectTimeProps {
  time: string | undefined
  setTime: (time: string | undefined) => void
  disabled?: boolean
}

const SelectTime = ({ time, setTime, disabled = false }: SelectTimeProps) => {
  const timeOptions = generateTimes()

  return (
    <Select onValueChange={setTime} defaultValue={time} value={time} disabled={disabled}>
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

export default memo(SelectTime)

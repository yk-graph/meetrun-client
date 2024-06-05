'use client'

import { memo } from 'react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CITY } from '@/constants'
import { cn } from '@/lib/utils'

interface CitySelectProps {
  selectBoxKey: number // [Tips] Shadcnでselectの初期状態にする時に必要 ex) https://github.com/shadcn-ui/ui/discussions/638
  prefectureId: string | undefined
  value: string | undefined
  setValue: (value: string | undefined) => void
  disabled?: boolean
}

const CitySelect = ({ selectBoxKey, prefectureId, value, setValue, disabled = false }: CitySelectProps) => {
  return (
    <Select key={selectBoxKey} onValueChange={setValue} value={value} disabled={disabled}>
      <SelectTrigger className="w-[120px] border-none">
        <SelectValue placeholder="市区町村" />
      </SelectTrigger>
      <SelectContent>
        {CITY.filter((item) => item.prefectureId === Number(prefectureId)).map((item) => (
          <SelectItem key={item.id} value={item.id.toString()}>
            <span className={cn(value && 'text-slate-700')}>{item.name}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
export default memo(CitySelect)

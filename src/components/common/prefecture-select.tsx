'use client'

import { memo } from 'react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

interface PrefectureSelectProps {
  selectBoxKey: number // [Tips] Shadcnでselectの初期状態にする時に必要 ex) https://github.com/shadcn-ui/ui/discussions/638
  setCity: (value: string | undefined) => void
  setCityKey: (key: number) => void
  items: { id: number; name: string }[]
  value: string | undefined
  setValue: (value: string | undefined) => void
}

const PrefectureSelect = ({ selectBoxKey, setCity, setCityKey, items, value, setValue }: PrefectureSelectProps) => {
  const handleChange = (value: string) => {
    setValue(value) // 都道府県の値をセット
    setCity(undefined) // 都道府県が変わった時は市区町村の値をリセットして初期表示のplaceHolderにする
    setCityKey(+new Date()) // [Tips] Shadcnでselectの初期状態にする時に必要 ex) https://github.com/shadcn-ui/ui/discussions/638
  }

  return (
    <Select key={selectBoxKey} onValueChange={(value: string) => handleChange(value)} value={value}>
      <SelectTrigger className="w-[120px] border-none">
        <SelectValue placeholder="都道府県" />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.id} value={item.id.toString()}>
            <span className={cn(item.id && 'text-slate-700')}>{item.name}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
export default memo(PrefectureSelect)

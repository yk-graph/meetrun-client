'use client'

import { memo } from 'react'

import { SelectOptionType } from '@/types'
import { Badge } from '../ui/badge'

interface Props {
  dateOptions: SelectOptionType[]
  selectedCalenderCode?: string
  handleClickDate: (value: string) => void
}

// Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する
const SelectEventDateBadgeComponent = ({ dateOptions, selectedCalenderCode, handleClickDate }: Props) => {
  return (
    <div className="space-y-2 w-full">
      <div className="flex flex-wrap gap-4">
        {dateOptions.map((item) => (
          <Badge
            key={item.value}
            variant={item.value === selectedCalenderCode ? 'default' : 'outline'}
            onClick={() => handleClickDate(item.value)}
            className="py-2"
          >
            {item.label}
          </Badge>
        ))}
      </div>
    </div>
  )
}

SelectEventDateBadgeComponent.displayName = 'SelectEventDateBadge'

export const SelectEventDateBadge = memo(SelectEventDateBadgeComponent)

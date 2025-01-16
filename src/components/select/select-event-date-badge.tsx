'use client'

import { memo, use } from 'react'

import { getEventsByGymProgramId } from '@/actions'
import { Label } from '@/components/ui/label'
import { SelectOptionType } from '@/types'
import { convertDateToJST } from '@/utils'
import { Badge } from '../ui/badge'

interface Props {
  gymId: string
  programId: string
  handleClickDate: (value: string) => void
  label?: boolean
  selectedCalenderCode?: string
}

// Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する
const SelectEventDateBadgeComponent = ({ gymId, programId, handleClickDate, label, selectedCalenderCode }: Props) => {
  // Tips: useを使用してPromiseを直接扱う | https://ja.react.dev/reference/react/use
  const events = use(getEventsByGymProgramId(gymId, programId))
  const displayEventItems: SelectOptionType[] =
    events.data?.map((event) => ({
      label: convertDateToJST(event.startAt!, 'short'),
      value: event.calenderCode,
    })) || []

  return (
    <div className="space-y-2 w-full">
      {label && <Label>日程</Label>}
      <div className="flex flex-wrap gap-4">
        {displayEventItems.map((item) => (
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

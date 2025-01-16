'use client'

import { memo, use } from 'react'

import { getProgramsByGym } from '@/actions'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SelectOptionType } from '@/types'

interface Props {
  gymId: string
  handleProgramChange: (value: string) => void
  label?: boolean
  programKey?: number
}

// Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する
const SelectProgramDropdownComponent = ({ gymId, handleProgramChange, label, programKey }: Props) => {
  // Tips: useを使用してPromiseを直接扱う | https://ja.react.dev/reference/react/use
  const programs = use(getProgramsByGym(gymId))
  const displayProgramLists: SelectOptionType[] =
    programs.data?.map((program) => ({
      label: program.title,
      value: program.id,
    })) || []

  return (
    <div className="space-y-2 w-full">
      {label && <Label>プログラム</Label>}
      <Select key={programKey} onValueChange={handleProgramChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="プログラムを選択" />
        </SelectTrigger>
        <SelectContent className="h-auto max-h-40 sm:max-h-80 max-w-80">
          <SelectGroup>
            {displayProgramLists.map((program) => (
              <SelectItem key={program.value} value={program.value}>
                {program.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

SelectProgramDropdownComponent.displayName = 'SelectProgramDropdown'

export const SelectProgramDropdown = memo(SelectProgramDropdownComponent)

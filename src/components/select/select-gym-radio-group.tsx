'use client'

import { memo, use } from 'react'

import { getGymByCityCode } from '@/actions'
import { GridContainer } from '@/components/container'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

interface Props {
  cityCode: string
  setGym: (gymId: string) => void
}

// Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する
const SelectGymRadioGroupComponent = ({ cityCode, setGym }: Props) => {
  // Tips: useを使用してPromiseを直接扱う | https://ja.react.dev/reference/react/use
  const gymLists = use(getGymByCityCode(cityCode))

  return (
    <RadioGroup onValueChange={setGym}>
      <GridContainer minmax={160} gap={4}>
        {gymLists.data?.map((gym) => (
          <div key={gym.id} className="flex items-center space-x-2">
            <RadioGroupItem value={gym.id} id={gym.id} />
            <Label htmlFor={gym.id}>{gym.name}</Label>
          </div>
        ))}
      </GridContainer>
    </RadioGroup>
  )
}

SelectGymRadioGroupComponent.displayName = 'SelectGymRadioGroup'

export const SelectGymRadioGroup = memo(SelectGymRadioGroupComponent)

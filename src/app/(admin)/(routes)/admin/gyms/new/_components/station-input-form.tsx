'use client'

import { SelectInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { useSelectList } from '@/hooks'
import { GymSchemaType } from '@/validations'
import { useFormContext } from 'react-hook-form'

interface Props {
  count: number
  handleRemove: (index: number) => void
}

export const StationInputForm = ({ count, handleRemove }: Props) => {
  const form = useFormContext<GymSchemaType>()
  const { displayCompanyList, displayLineList, displayStationList } = useSelectList()

  return (
    <div className="flex items-center gap-x-4">
      {/* 鉄道会社 */}
      <SelectInput
        name={`stations.${count}.companyCode`}
        items={displayCompanyList(form.getValues('prefectureCode'))}
        placeholder="鉄道会社"
      />
      {/* 路線 */}
      <SelectInput
        name={`stations.${count}.lineCode`}
        items={displayLineList(form.getValues('prefectureCode'), form.getValues(`stations.${count}.companyCode`))}
        placeholder="路線"
      />
      {/* 駅名 */}
      <SelectInput
        name={`stations.${count}.stationCode`}
        items={displayStationList(form.getValues(`stations.${count}.lineCode`))}
        placeholder="駅名"
      />
      {count > 0 ? (
        <Button variant={'ghost'} onClick={() => handleRemove(count)}>
          削除
        </Button>
      ) : (
        <div className="w-56" />
      )}
    </div>
  )
}

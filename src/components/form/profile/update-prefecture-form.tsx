'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { PREFECTURE } from '@/constants'
import { useActiveArea } from '@/stores'

export const UpdatePrefectureForm = () => {
  const { selectedPrefectures, setSelectedPrefecture } = useActiveArea()

  return (
    <div className="w-1/2 space-y-4">
      <h3 className="font-bold">都道府県を選択</h3>

      <div className="h-72 overflow-y-scroll space-y-4">
        {PREFECTURE.map(({ id, value }) => (
          <div key={id} className="flex flex-row items-center space-x-2 space-y-0">
            <Checkbox
              id={value}
              checked={selectedPrefectures.includes(id)}
              onCheckedChange={() => setSelectedPrefecture(id)}
            />
            <label htmlFor={value} className="leading-none">
              {value}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

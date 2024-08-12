'use client'

import { useMemo } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { CITY } from '@/constants'
import { cn } from '@/lib/utils'
import { useActiveArea } from '@/stores'

export const UpdateCityForm = () => {
  const { selectedPrefectures, selectedCities, setSelectedCity } = useActiveArea()

  const anableSelectCity = useMemo(() => {
    return CITY.filter(({ prefectureId }) => selectedPrefectures.includes(prefectureId))
  }, [selectedPrefectures])

  return (
    <div className="w-1/2 space-y-4">
      <h3 className={cn('font-bold', !selectedPrefectures.length && 'text-slate-300')}>市区町村を選択</h3>

      {!!selectedPrefectures.length && (
        <div className="h-72 overflow-y-scroll space-y-4">
          {anableSelectCity.map(({ id, value }) => (
            <div key={id} className="flex flex-row items-center space-x-2 space-y-0">
              <Checkbox id={value} checked={selectedCities.includes(id)} onCheckedChange={() => setSelectedCity(id)} />
              <label htmlFor={value} className="leading-none">
                {value}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

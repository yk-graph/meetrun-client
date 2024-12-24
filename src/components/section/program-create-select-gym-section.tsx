'use client'

import { Suspense, useCallback, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { LoadingDot } from '@/components/common'
import { SelectAreaDropdown, SelectGymRadioGroup } from '@/components/select'
import { ProgramSchemaType } from '@/validations'

export const ProgramCreateSelectGymSection = () => {
  const [selectedPrefecture, setPrefecture] = useState<string>()
  const [selectedCity, setCity] = useState<string>()

  // Tips: useFormContextを使うと、親コンポーネントで定義したFormProviderの値を取得できる
  const { setValue } = useFormContext<ProgramSchemaType>()

  const handlePrefectureChange = (value: string) => {
    setPrefecture(value)
    setCity(undefined)
  }

  const handleCityChange = (value: string) => {
    setCity(value)
  }

  const handleGymSelect = useCallback(
    (gymId: string) => {
      setValue('gymId', gymId)
    },
    [setValue]
  )

  return (
    <div className="space-y-4">
      <SelectAreaDropdown
        selectedPrefecture={selectedPrefecture}
        handlePrefectureChange={handlePrefectureChange}
        handleCityChange={handleCityChange}
        label
      />

      <p className="text-sm mb-1">都道府県と市区町村を選択するとジムが表示されるので選択してください</p>

      {/* Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する */}
      <Suspense fallback={<LoadingDot />}>
        {selectedCity && <SelectGymRadioGroup cityCode={selectedCity} setGym={handleGymSelect} />}
      </Suspense>
    </div>
  )
}

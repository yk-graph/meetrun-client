'use client'

import { useRouter } from 'next/navigation'
import { Suspense, useCallback, useState } from 'react'

import { LoadingDot } from '@/components/common'
import { SelectAreaDropdown, SelectGymRadioGroup } from '@/components/select'
import { Button } from '@/components/ui/button'

export const ProgramCreateSelectGymSection = () => {
  const router = useRouter()
  const [selectedPrefecture, setPrefecture] = useState<string>()
  const [selectedCity, setCity] = useState<string>()
  const [selectedGym, setGym] = useState<string>()

  const handlePrefectureChange = (value: string) => {
    setPrefecture(value)
    setCity(undefined)
  }

  const handleCityChange = (value: string) => {
    setCity(value)
  }

  const handleGymSelect = useCallback((gymId: string) => {
    setGym(gymId)
  }, [])

  const handleSubmit = () => {
    if (!selectedGym) return

    router.push(`/programs/new?gymId=${selectedGym}`)
  }

  return (
    <div className="space-y-4">
      <SelectAreaDropdown
        selectedPrefecture={selectedPrefecture}
        handlePrefectureChange={handlePrefectureChange}
        handleCityChange={handleCityChange}
      />

      <p className="text-sm mb-1">都道府県と市区町村を選択するとジムが表示されるので選択してください</p>

      {/* Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する */}
      <Suspense fallback={<LoadingDot />}>
        {selectedCity && <SelectGymRadioGroup cityCode={selectedCity} setGym={handleGymSelect} />}
      </Suspense>

      <div className="flex justify-end">
        <Button size={'sm'} disabled={!selectedGym} onClick={handleSubmit}>
          次へ
        </Button>
      </div>
    </div>
  )
}

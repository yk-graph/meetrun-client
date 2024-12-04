'use client'

import { useRouter } from 'next/navigation'
import { memo, Suspense, use, useMemo, useState } from 'react'

import { getGymByCityCode } from '@/actions'
import { LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CityCodeType, PrefectureCodeType } from '@/types'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

interface Props {
  cityCode: string
  setGym: (gymId: string) => void
}

// Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する
const GymList = memo(({ cityCode, setGym }: Props) => {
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
})

export const SelectAreaToGym = () => {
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

  const handleSubmit = () => {
    if (!selectedGym) return

    router.push(`/programs/new?gymId=${selectedGym}`)
  }

  const displayPrefectureList = useMemo(() => {
    return PrefectureData.map((prefecture: PrefectureCodeType) => ({
      label: prefecture.name,
      value: prefecture.code,
    }))
  }, [])

  const displayCityList = useMemo(() => {
    if (!selectedPrefecture) return []

    return CityData.filter((city: CityCodeType) => city.prefectureCode === selectedPrefecture).map((item) => ({
      label: item.name,
      value: item.code,
    }))
  }, [selectedPrefecture])

  return (
    <div className="flex flex-col gap-y-8">
      {/* エリア選択 */}
      <div className="flex items-center gap-x-4">
        {/* 都道府県 */}
        <div className="space-y-2 w-full">
          <Label>都道府県</Label>
          <Select onValueChange={handlePrefectureChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="都道府県を選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {displayPrefectureList.map((prefecture) => (
                  <SelectItem key={prefecture.value} value={prefecture.value}>
                    {prefecture.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* 市区町村 */}
        <div className="space-y-2 w-full">
          <Label>市区町村</Label>
          <Select onValueChange={handleCityChange} disabled={!selectedPrefecture}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="市区町村を選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {displayCityList.map((city) => (
                  <SelectItem key={city.value} value={city.value}>
                    {city.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ジム選択 */}
      <p className="text-sm mb-1">都道府県と市区町村を選択するとジムが表示されるので選択してください</p>
      {selectedCity && (
        <Suspense fallback={<LoadingDot />}>
          <GymList cityCode={selectedCity} setGym={setGym} />
        </Suspense>
      )}

      {/* ボタン */}
      <div className="flex justify-end">
        <Button size={'sm'} disabled={!selectedGym} onClick={handleSubmit}>
          次へ
        </Button>
      </div>
    </div>
  )
}

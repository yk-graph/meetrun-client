'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import { SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { generateUserIndexQuery } from '@/utils'

import CityData from '@/data/city.json'
import PrefectureData from '@/data/prefecture.json'

export const UserTopContent = () => {
  const searchParams = useSearchParams()
  const router = useRouter()

  // queryParams
  const prefectureCode = searchParams.get('prefectureCode') || undefined
  const cityCode = searchParams.get('cityCode') || undefined
  const keyword = searchParams.get('keyword') || undefined

  // state
  const [selectedPrefecture, setSelectedPrefecture] = useState(prefectureCode)
  const [prefectureKey, setPrefectureKey] = useState(+new Date())
  const [selectedCity, setSelectedCity] = useState(cityCode)
  const [cityKey, setCityKey] = useState(+new Date() + 10)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)

  const prefectureList = PrefectureData.map((prefecture) => ({
    label: prefecture.name,
    value: prefecture.code.toString(),
  }))

  const cityList = useMemo(
    () =>
      CityData.filter((city) => city.prefectureCode.toString() === selectedPrefecture).map((item) => ({
        label: item.name,
        value: item.code.toString(),
      })),
    [selectedPrefecture],
  )

  const handleChangePrefecture = (value: string) => {
    setSelectedPrefecture((prev) => {
      if (prev === value) return undefined

      setSelectedCity(undefined) // 都道府県が変更された場合は、市区町村の選択状態をリセットする
      setCityKey(+new Date() + 10)
      return value
    })
  }

  const handleChangeCity = (value: string) => {
    setSelectedCity((prev) => {
      if (prev === value) return undefined

      return value
    })
  }

  const handleSearch = () => {
    const query = generateUserIndexQuery({
      prefectureCode: selectedPrefecture,
      cityCode: selectedCity,
      keyword: selectedKeyword,
    })

    router.push(`/users?${query}`)
  }

  const handleReset = () => {
    setSelectedPrefecture(undefined)
    setPrefectureKey(+new Date())
    setSelectedCity(undefined)
    setCityKey(+new Date() + 10)
    setSelectedKeyword(undefined)

    router.push('/users')
  }

  return (
    <div className="h-96 w-full relative">
      <Image
        src={'/image/common/meet-1.jpg'}
        alt="カバー画像"
        fill
        sizes="100%"
        priority={true}
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 inset-x-0 bottom-8 m-auto h-fit w-fit m-container flex flex-col items-center gap-y-6 sm:backdrop-blur-sm sm:py-4 sm:px-8 sm:border sm:border-white/25 sm:rounded-lg">
        <div className="flex flex-col gap-y-4">
          {/* 都道府県 */}
          <SelectDropdown
            key={prefectureKey}
            items={prefectureList}
            placeholder="都道府県"
            width={80}
            defaultValue={selectedPrefecture}
            handleChange={handleChangePrefecture}
          />

          {/* 市区町村 */}
          <SelectDropdown
            key={cityKey}
            items={cityList}
            placeholder="市区町村"
            width={80}
            defaultValue={selectedCity}
            handleChange={handleChangeCity}
          />

          {/* キーワード */}
          <Input
            value={selectedKeyword}
            onChange={(e) => setSelectedKeyword(e.target.value)}
            placeholder="キーワードを入力"
            defaultValue={selectedKeyword || ''}
          />
        </div>
        <div className="flex flex-col gap-y-2">
          <Button size={'sm'} variant={'outline'} onClick={handleSearch}>
            絞り込む
          </Button>
          <button className="text-sm text-white" onClick={handleReset}>
            リセット
          </button>
        </div>
      </div>
    </div>
  )
}

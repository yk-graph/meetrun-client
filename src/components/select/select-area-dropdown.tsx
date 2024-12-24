'use client'

import { useMemo } from 'react'

import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CityCodeType, PrefectureCodeType } from '@/types'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

interface Props {
  selectedPrefecture: string | undefined
  handlePrefectureChange: (value: string) => void
  handleCityChange: (value: string) => void
  label?: boolean
  prefKey?: number
}

export const SelectAreaDropdown = ({
  selectedPrefecture,
  handlePrefectureChange,
  handleCityChange,
  label,
  prefKey,
}: Props) => {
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
    <div className="w-full flex items-center gap-x-4">
      {/* 都道府県 */}
      <div className="space-y-2 w-full">
        {label && <Label>都道府県</Label>}
        <Select key={prefKey} onValueChange={handlePrefectureChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="都道府県を選択" />
          </SelectTrigger>
          <SelectContent className="h-40 sm:h-80">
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
        {label && <Label>市区町村</Label>}
        <Select onValueChange={handleCityChange} disabled={!selectedPrefecture}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="市区町村を選択" />
          </SelectTrigger>
          <SelectContent className="h-40 sm:h-80">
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
  )
}

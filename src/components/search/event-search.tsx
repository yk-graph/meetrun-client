'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { useAreaList } from '@/hooks'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

const whenOptions = [
  { label: '今日', value: 'today' },
  { label: '明日', value: 'tomorrow' },
  { label: '明後日', value: 'dayAfterTomorrow' },
] as const

const categoryOptions = [
  { label: 'ランニング', value: 'running' },
  { label: 'ウォーキング', value: 'walking' },
  { label: 'ヨガ', value: 'yoga' },
  { label: 'トレーニング', value: 'training' },
  { label: 'その他', value: 'other' },
] as const

export const EventSearch = () => {
  const { selectedPrefecture, setPrefecture, displayPrefectureList, displayCityList } = useAreaList()

  const [selectWhen, setSelectWhen] = useState<(typeof whenOptions)[number]['value']>() // Tips: 既存の配列オブジェクトからUNION型を作る方法 | typeof whenOptions[number]['value'] is 'today' | 'tomorrow' | 'dayAfterTomorrow'
  const [selectCategory, setSelectCategory] = useState<(typeof categoryOptions)[number]['value']>()
  const [selectedCity, setCity] = useState<string>()

  return (
    <div className="w-fit flex items-center gap-0 sm:gap-2 bg-white px-2 rounded-md">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
            <span className="text-ellipsis overflow-hidden">
              {selectWhen ? whenOptions.find((when) => when.value === selectWhen)?.label : 'いつ'}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-20">
          {whenOptions.map((when) => (
            <DropdownMenuItem key={when.value} onSelect={() => setSelectWhen(when.value)}>
              {when.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation={'vertical'} className="border-slate-500 h-4" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
            <span className="text-ellipsis overflow-hidden">
              {selectedPrefecture ? convertPrefectureCodeToName(selectedPrefecture) : 'どこで'}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-20 max-h-60 overflow-y-scroll">
          {displayPrefectureList.map((prefecture) => (
            <DropdownMenuItem key={prefecture.value} onSelect={() => setPrefecture(prefecture.value)}>
              {prefecture.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {selectedPrefecture && (
        <>
          <Separator orientation={'vertical'} className="border-slate-500 h-4" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
                <span className="text-ellipsis overflow-hidden">
                  {selectedCity ? convertCityCodeToName(selectedCity) : 'どこで'}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-20 max-h-60 overflow-y-scroll">
              {displayCityList.map((city) => (
                <DropdownMenuItem key={city.value} onSelect={() => setCity(city.value)}>
                  {city.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}

      <Separator orientation={'vertical'} className="border-slate-500 h-4" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
            <span className="text-ellipsis overflow-hidden">
              {selectCategory ? categoryOptions.find((category) => category.value === selectCategory)?.label : 'どんな'}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-20">
          {categoryOptions.map((category) => (
            <DropdownMenuItem key={category.value} onSelect={() => setSelectCategory(category.value)}>
              {category.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

'use client'

import { useRouter } from 'next/navigation'
import qs from 'query-string'

import { EventCalender, EventKeyword, EventSelectCategory } from '@/components/search'
import { SelectAreaDropdown } from '@/components/select'
import { Button } from '@/components/ui/button'
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useEventSearchModal } from '@/stores'

export const EventSearchModal = () => {
  const router = useRouter()
  const { date, prefKey, prefectureCode, setPrefectureCode, cityCode, setCityCode, category, keyword, reset, onClose } =
    useEventSearchModal()

  const handlePrefectureChange = (value: string) => {
    setPrefectureCode(value)
    setCityCode(undefined)
  }

  const handleCityChange = (value: string) => {
    setCityCode(value)
  }

  const handleClickSearch = () => {
    const query = qs.stringify({
      date: date
        ? `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(
            2,
            '0',
          )}`
        : undefined,
      prefectureCode,
      cityCode,
      category,
      keyword: keyword === '' ? undefined : keyword,
    })

    router.push(`/events?${query}`)
    onClose()
  }

  const handleClickReset = () => {
    reset()
  }

  return (
    <DialogContent className="rounded-lg">
      <DialogHeader className="px-4">
        <DialogTitle>検索条件</DialogTitle>
        <DialogDescription>検索条件を選択してください</DialogDescription>
      </DialogHeader>
      <div className="max-h-80 overflow-y-scroll px-4 space-y-2">
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">日程</label>
          <div className="flex-1">
            <EventCalender />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">エリア</label>
          <div className="flex-1">
            <SelectAreaDropdown
              selectedPrefecture={prefectureCode}
              handlePrefectureChange={handlePrefectureChange}
              handleCityChange={handleCityChange}
              prefKey={prefKey}
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">カテゴリー</label>
          <div className="flex-1">
            <EventSelectCategory />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">キーワード</label>
          <div className="flex-1">
            <EventKeyword />
          </div>
        </div>
      </div>
      <DialogFooter className="px-4">
        <Button size={'sm'} variant={'ghost'} onClick={handleClickReset}>
          クリア
        </Button>
        <Button size={'sm'} className="sm:ml-auto" onClick={handleClickSearch}>
          検索する
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

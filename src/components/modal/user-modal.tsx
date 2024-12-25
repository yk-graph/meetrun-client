'use client'

import { useRouter } from 'next/navigation'
import qs from 'query-string'

import { UserAgeSelect, UserGenderSelect, UserJobSelect, UserKeyword } from '@/components/search'
import { SelectAreaDropdown } from '@/components/select'
import { Button } from '@/components/ui/button'
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useUserModal } from '@/stores'

export const UserModal = () => {
  const router = useRouter()
  const {
    prefKey,
    prefectureCode,
    setPrefectureCode,
    cityCode,
    setCityCode,
    gender,
    age,
    job,
    keyword,
    reset,
    onClose,
  } = useUserModal()

  const handlePrefectureChange = (value: string) => {
    setPrefectureCode(value)
    setCityCode(undefined)
  }

  const handleCityChange = (value: string) => {
    setCityCode(value)
  }

  const handleClickSearch = () => {
    const query = qs.stringify({
      prefectureCode,
      cityCode,
      gender,
      age,
      job,
      keyword: keyword === '' ? undefined : keyword,
    })

    router.push(`/users?${query}`)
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
        {/* 年齢 */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">性別</label>
          <div className="flex-1">
            <UserGenderSelect />
          </div>
        </div>

        {/* 年齢 */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">性別</label>
          <div className="flex-1">
            <UserAgeSelect />
          </div>
        </div>

        {/* 職業 */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">職業</label>
          <div className="flex-1">
            <UserJobSelect />
          </div>
        </div>

        {/* 活動エリア */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center border-b border-slate-300 p-2">
          <label className="text-sm text-slate-500 font-bold w-32">活動エリア</label>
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
          <label className="text-sm text-slate-500 font-bold w-32">キーワード</label>
          <div className="flex-1">
            <UserKeyword />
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

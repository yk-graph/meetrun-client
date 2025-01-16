'use client'

import { useRouter } from 'next/navigation'
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react'

import { getEventsByGymProgramId } from '@/actions'
import { LoadingDot } from '@/components/common'
import {
  SelectAreaDropdown,
  SelectEventDateBadge,
  SelectGymRadioGroup,
  SelectProgramDropdown,
} from '@/components/select'
import { Button } from '@/components/ui/button'
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useEventSearchModal } from '@/stores'
import { SelectOptionType } from '@/types'
import { convertDateToJST } from '@/utils'

export const EventSearchModal = () => {
  const router = useRouter()
  const [dateOptions, setDateOptions] = useState<SelectOptionType[]>()
  const {
    prefKey,
    prefectureCode,
    setPrefectureCode,
    cityCode,
    setCityCode,
    gymId,
    setGymId,
    programKey,
    programId,
    setProgramId,
    calenderCode,
    setCalenderCode,
    reset,
    onClose,
  } = useEventSearchModal()

  useEffect(() => {
    if (!gymId || !programId) return

    // ジムIDとプログラムIDが変更されたタイミングで選択中の日程をリセット
    setCalenderCode(undefined)

    getEventsByGymProgramId(gymId, programId).then((events) => {
      setDateOptions(
        events.data?.map((event) => ({
          label: convertDateToJST(event.startAt!, 'short'),
          value: event.calenderCode,
        })) || [],
      )
    })
  }, [gymId, programId, setCalenderCode])

  const handlePrefectureChange = (value: string) => {
    setPrefectureCode(value)
    setCityCode(undefined)
  }

  const handleCityChange = (value: string) => {
    setCityCode(value)
  }

  const handleGymSelect = useCallback(
    (selectedGymId: string) => {
      setGymId(selectedGymId)
    },
    [setGymId],
  )

  const handleProgramChange = useCallback(
    (selectedProgramId: string) => {
      setProgramId(selectedProgramId)
    },
    [setProgramId],
  )

  const handleClickDate = useCallback(
    (selectedCalenderCode: string) => {
      setCalenderCode(selectedCalenderCode)
    },
    [setCalenderCode],
  )

  const handleClickSearch = () => {
    router.push(`gyms/${gymId}/${programId}/${calenderCode}`)
    onClose()
  }

  const handleClickReset = () => {
    setDateOptions(undefined)
    reset()
  }

  const isDisabled = useMemo(
    () => !prefectureCode || !cityCode || !gymId || !programId || !calenderCode,
    [prefectureCode, cityCode, gymId, programId, calenderCode],
  )

  return (
    <DialogContent className="rounded-lg">
      <DialogHeader className="px-4">
        <DialogTitle>条件を入力</DialogTitle>
        <DialogDescription>
          エリア・ジム・プログラム・日程
          <br />
          全て選択してください
        </DialogDescription>
      </DialogHeader>
      <div className="max-h-80 overflow-y-scroll px-4 space-y-2">
        {/* エリア（都道府県・市区町村） */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center p-2">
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

        {/* ジム */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-start p-2">
          <label className="text-sm text-slate-500 font-bold w-32">ジム</label>
          <div className="flex-1">
            {/* Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する */}
            <Suspense fallback={<LoadingDot />}>
              {cityCode ? (
                <SelectGymRadioGroup cityCode={cityCode} setGym={handleGymSelect} />
              ) : (
                <p className="text-xs text-slate-500">エリア未選択</p>
              )}
            </Suspense>
          </div>
        </div>

        {/* プログラム */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-center p-2">
          <label className="text-sm text-slate-500 font-bold w-32">プログラム</label>
          <div className="flex-1">
            {/* Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する */}
            <Suspense fallback={<LoadingDot />}>
              {gymId ? (
                <SelectProgramDropdown
                  gymId={gymId}
                  handleProgramChange={handleProgramChange}
                  programKey={programKey}
                />
              ) : (
                <p className="text-xs text-slate-500">ジム未選択</p>
              )}
            </Suspense>
          </div>
        </div>

        {/* 日程 */}
        <div className="flex flex-col sm:flex-row gap-y-2 sm:items-start p-2">
          <label className="text-sm text-slate-500 font-bold w-32 sm:mt-2">日程</label>
          <div className="flex-1">
            {/* Tips: Suspenseを使用して非同期データを取得する方法 | Suspenseでラップされている中でデータをfetchするPromiseの処理を実行する */}
            {/* <Suspense fallback={<LoadingDot />}> */}
            {dateOptions ? (
              <SelectEventDateBadge
                dateOptions={dateOptions}
                selectedCalenderCode={calenderCode}
                handleClickDate={handleClickDate}
              />
            ) : (
              <p className="text-xs text-slate-500 mt-[10px]">プログラム未選択</p>
            )}
            {/* </Suspense> */}
          </div>
        </div>
      </div>

      <DialogFooter className="px-4">
        <Button size={'sm'} variant={'ghost'} onClick={handleClickReset}>
          クリア
        </Button>
        <Button size={'sm'} className="sm:ml-auto" disabled={isDisabled} onClick={handleClickSearch}>
          プログラムページへ
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

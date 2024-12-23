import { Category } from '@prisma/client'
import { create } from 'zustand'

import { PROGRAM_CATEGORY } from '@/constants'
import { CityCodeType, PrefectureCodeType, SelectOptionType } from '@/types'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

export const whenOptions = [
  { label: '今日', value: 'today' },
  { label: '明日', value: 'tomorrow' },
  { label: '土曜', value: 'saturday' },
  { label: '日曜', value: 'sunday' },
] as const

export const categoryOptions = Object.entries(PROGRAM_CATEGORY).map(
  ([key, value]) =>
    ({
      label: value,
      value: key as Category,
    } as const)
)

const getDisplayPrefectureList = (): SelectOptionType[] => {
  return PrefectureData.map((prefecture: PrefectureCodeType) => ({
    label: prefecture.name,
    value: prefecture.code,
  }))
}

const getDisplayCityList = (prefectureCode: string): SelectOptionType[] => {
  if (!prefectureCode) return []

  return CityData.filter((city: CityCodeType) => city.prefectureCode === prefectureCode).map((item) => ({
    label: item.name,
    value: item.code,
  }))
}

const convertWhenToDate = (when: (typeof whenOptions)[number]['value']) => {
  const date = new Date()

  switch (when) {
    case 'today':
      return date
    case 'tomorrow':
      date.setDate(date.getDate() + 1)
      return date
    case 'saturday':
      // 選択した日が土曜日の場合は次の土曜日を返す
      if (date.getDay() === 6) {
        date.setDate(date.getDate() + 7)
        return date
      }
      date.setDate(date.getDate() + (6 - date.getDay()))
      return date
    case 'sunday':
      // 選択した日が日曜日の場合は次の日曜日を返す
      if (date.getDay() === 0) {
        date.setDate(date.getDate() + 7)
        return date
      }
      date.setDate(date.getDate() + (7 - date.getDay()))
      return date
  }
}

type EventSearch = {
  when?: (typeof whenOptions)[number]['value'] // Tips: 既存の配列オブジェクトからUNION型を作る方法
  setWhen: (when: (typeof whenOptions)[number]['value'] | undefined) => void
  date?: Date // 選択した日付のDateオブジェクト
  setDate: (date: Date | undefined) => void
  prefKey: number // Tips: セレクトボックスを初期状態に戻すためのキー
  setPrefKey: (prefKey: number) => void
  prefectureCode?: string // 選択した都道府県のコード
  setPrefectureCode: (prefectureCode: string | undefined) => void
  cityCode?: string // 選択した市区町村のコード
  setCityCode: (cityCode: string | undefined) => void
  category?: Category // 選択したカテゴリ
  setCategory: (category: Category | undefined) => void

  displayPrefectureList: SelectOptionType[] // 都道府県の選択肢
  displayCityList: SelectOptionType[] // 市区町村の選択肢

  reset: () => void
}

export const useEventSearch = create<EventSearch>((set, get) => ({
  when: undefined,
  setWhen: (when) => {
    if (!when) {
      set({ when })
      return
    }

    const currentDate = get().date
    const selectedDate = convertWhenToDate(when)

    if (!currentDate || currentDate.toDateString() !== selectedDate.toDateString()) {
      set({ when })
      set({ date: selectedDate })
    }
  },
  date: undefined,
  setDate: (date) => set({ date }),
  prefKey: +new Date(),
  setPrefKey: () => set({ prefKey: +new Date() }),
  prefectureCode: undefined,
  setPrefectureCode: (prefectureCode) => {
    const { cityCode } = get()

    if (!prefectureCode) {
      return
    }

    if (cityCode) {
      set({ cityCode: undefined })
    }

    set({ prefectureCode })
    set({ displayCityList: getDisplayCityList(prefectureCode) })
  },
  cityCode: undefined,
  setCityCode: (cityCode) => set({ cityCode }),
  category: undefined,
  setCategory: (category) => set({ category }),

  displayPrefectureList: getDisplayPrefectureList(),
  displayCityList: [],

  reset: () => {
    set({
      when: undefined,
      date: undefined,
      prefKey: +new Date(),
      prefectureCode: undefined,
      cityCode: undefined,
      category: undefined,
    })
  },
}))

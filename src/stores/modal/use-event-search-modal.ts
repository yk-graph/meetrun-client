import { Category } from '@prisma/client'
import { create } from 'zustand'

import { CityCodeType, PrefectureCodeType, SelectOptionType } from '@/types'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

type EventSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void

  date?: Date // 選択した日付のDateオブジェクト
  setDate: (date: Date | undefined) => void
  prefKey: number // Tips: セレクトボックスを初期状態に戻す方法 | 都道府県のセレクトボックスをリセットするためのキー
  setPrefKey: (prefKey: number) => void
  prefectureCode?: string // 選択した都道府県のコード
  setPrefectureCode: (prefectureCode: string | undefined) => void
  cityCode?: string // 選択した市区町村のコード
  setCityCode: (cityCode: string | undefined) => void
  categoryKey: number // カテゴリのセレクトボックスをリセットするためのキー
  setCategoryKey: (categoryKey: number) => void
  category?: Category // 選択したカテゴリ
  setCategory: (category: Category | undefined) => void
  keyword: string // キーワード
  setKeyword: (keyword: string) => void

  displayPrefectureList: SelectOptionType[] // 都道府県の選択肢
  displayCityList: SelectOptionType[] // 市区町村の選択肢

  reset: () => void
}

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

export const useEventSearchModal = create<EventSearchModal>((set, get) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),

  date: undefined,
  setDate: (date) => set({ date }),
  prefKey: +new Date(),
  setPrefKey: (prefKey) => set({ prefKey }),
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

  categoryKey: +new Date(),
  setCategoryKey: (categoryKey) => set({ categoryKey }),
  category: undefined,
  setCategory: (category) => set({ category }),
  keyword: '',
  setKeyword: (keyword) => set({ keyword }),

  displayPrefectureList: getDisplayPrefectureList(),
  displayCityList: [],

  reset: () => {
    set({
      date: undefined,
      prefKey: +new Date(),
      prefectureCode: undefined,
      cityCode: undefined,
      categoryKey: +new Date(),
      category: undefined,
      keyword: '',
    })
  },
}))

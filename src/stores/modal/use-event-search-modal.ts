import { Category } from '@prisma/client'
import { create } from 'zustand'

import { CityCodeType, PrefectureCodeType, SelectOptionType } from '@/types'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

type EventSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void

  prefKey: number // Tips: セレクトボックスを初期状態に戻す方法 | 都道府県のセレクトボックスをリセットするためのキー
  setPrefKey: (prefKey: number) => void
  prefectureCode?: string // 選択した都道府県のコード
  setPrefectureCode: (prefectureCode: string | undefined) => void

  cityCode?: string // 選択した市区町村のコード
  setCityCode: (cityCode: string | undefined) => void

  gymId?: string // 選択したジムのID
  setGymId: (gymId: string) => void

  programKey: number // プログラムのセレクトボックスをリセットするためのキー
  setProgramKey: (programKey: number) => void
  programId?: string // 選択したプログラムid
  setProgramId: (programId: string | undefined) => void

  displayPrefectureList: SelectOptionType[] // 都道府県の選択肢
  displayCityList: SelectOptionType[] // 市区町村の選択肢

  calenderCode?: string // 選択した日程のコード
  setCalenderCode: (calenderCode: string | undefined) => void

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

  gymId: undefined,
  setGymId: (gymId) => set({ gymId }),

  programKey: +new Date(),
  setProgramKey: (programKey) => set({ programKey }),
  programId: undefined,
  setProgramId: (programId) => set({ programId }),

  calenderCode: undefined,
  setCalenderCode: (calenderCode) => set({ calenderCode }),

  displayPrefectureList: getDisplayPrefectureList(),
  displayCityList: [],

  reset: () => {
    set({
      prefKey: +new Date(),
      prefectureCode: undefined,
      cityCode: undefined,
      gymId: undefined,
      programKey: +new Date(),
      programId: undefined,
      calenderCode: undefined,
    })
  },
}))

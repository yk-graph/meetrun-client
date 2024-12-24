import { create } from 'zustand'
import { Age, Gender, Job } from '@prisma/client'

import { CityCodeType, PrefectureCodeType, SelectOptionType } from '@/types'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

type UserModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void

  prefKey: number // Tips: セレクトボックスを初期状態に戻す方法 | 都道府県のセレクトボックスをリセットするためのキー
  setPrefKey: (prefKey: number) => void
  prefectureCode?: string // 選択した都道府県のコード
  setPrefectureCode: (prefectureCode: string | undefined) => void
  cityCode?: string // 選択した市区町村のコード
  setCityCode: (cityCode: string | undefined) => void

  genderKey: number
  setGenderKey: (genderKey: number) => void
  gender?: Gender // 性別
  setGender: (gender: Gender | undefined) => void

  ageKey: number
  setAgeKey: (ageKey: number) => void
  age?: Age // 年齢
  setAge: (age: Age | undefined) => void

  jobKey: number
  setJobKey: (jobKey: number) => void
  job?: Job // 職業
  setJob: (job: Job) => void

  keyword: string // キーワード
  setKeyword: (keyword: string | undefined) => void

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

export const useUserModal = create<UserModal>((set, get) => ({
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

  genderKey: +new Date(),
  setGenderKey: (genderKey: number) => set({ genderKey }),
  gender: undefined,
  setGender: (gender) => set({ gender }),

  ageKey: +new Date(),
  setAgeKey: (ageKey) => set({ ageKey }),
  age: undefined,
  setAge: (age) => set({ age }),

  jobKey: +new Date(),
  setJobKey: (jobKey) => set({ jobKey }),
  job: undefined,
  setJob: (job) => set({ job }),

  keyword: '',
  setKeyword: (keyword) => set({ keyword }),

  displayPrefectureList: getDisplayPrefectureList(),
  displayCityList: [],

  reset: () => {
    set({
      prefKey: +new Date(),
      prefectureCode: undefined,
      cityCode: undefined,

      genderKey: +new Date(),
      gender: undefined,

      ageKey: +new Date(),
      age: undefined,

      jobKey: +new Date(),
      job: undefined,

      keyword: '',
    })
  },
}))

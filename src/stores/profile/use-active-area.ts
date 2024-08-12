import { CITY } from '@/constants'
import { create } from 'zustand'

type ActiveArea = {
  selectedPrefectures: number[]
  selectedCities: number[]
  setSelectedPrefecture: (item: number) => void
  setSelectedCity: (item: number) => void
  setPrefectures: (items: number[]) => void
  setCities: (items: number[]) => void
}

const useActiveArea = create<ActiveArea>((set, get) => ({
  selectedPrefectures: [],
  selectedCities: [],

  setSelectedPrefecture: (item) => {
    const { selectedPrefectures, selectedCities } = get()

    if (selectedPrefectures.includes(item)) {
      const currentCities = CITY.filter(({ prefectureId }) => prefectureId === item).map(({ id }) => id)

      set({ selectedPrefectures: selectedPrefectures.filter((prefecture) => prefecture !== item) })
      set({ selectedCities: selectedCities.filter((city) => !currentCities.includes(city)) })
    } else {
      set({ selectedPrefectures: [...selectedPrefectures, item] })
    }
  },
  setSelectedCity: (item) => {
    const { selectedCities } = get()

    if (selectedCities.includes(item)) {
      const _selectedCities = selectedCities.filter((city) => city !== item)
      set({ selectedCities: _selectedCities })

      // 現在選択されている市区町村のデータ
      const currentSelectedCities = CITY.filter(({ id }) => _selectedCities.includes(id))

      // 現在選択されている市区町村の都道府県IDのリスト(Array.from(new Set)を使って重複を削除)
      const currentSelectedPrefectures = Array.from(
        new Set(currentSelectedCities.map(({ prefectureId }) => prefectureId))
      )

      set({ selectedPrefectures: currentSelectedPrefectures })
    } else {
      set({ selectedCities: [...selectedCities, item] })
    }
  },

  setPrefectures: (items: number[]) => {
    set({ selectedPrefectures: items })
  },
  setCities: (items: number[]) => {
    set({ selectedCities: items })
  },
}))

export default useActiveArea

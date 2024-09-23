import { CITY } from '@/constants'
import { create } from 'zustand'

type GymSearch = {
  prefectureId: string // 選択された都道府県ID
  setPrefectureId: (prefecture: string) => void // 都道府県IDをセットする関数
  prefKey: number // 都道府県のセレクトボックスをリセットするためのキー
  setPrefKey: (prefKey: number) => void // 都道府県のセレクトボックスをリセットするためのキーをセットする関数

  anableSelectCities: { id: string; value: string }[] // 選択可能な市区町村ID
  setAnableSelectCities: (cities: { id: string; value: string }[]) => void // 選択可能な市区町村IDをセットする関数

  cityId: string // 選択された市区町村ID
  setCityId: (city: string) => void // 市区町村IDをセットする関数
  cityKey: number // 市区町村のセレクトボックスをリセットするためのキー
  setCityKey: (cityKey: number) => void // 市区町村のセレクトボックスをリセットするためのキーをセットする関数

  keyword: string // 入力された検索キーワード
  setKeyword: (keyword: string) => void // 検索キーワードをセットする関数

  reset: () => void // 検索条件をリセットする関数
}

const useGymSearch = create<GymSearch>((set, get) => ({
  prefectureId: '',

  setPrefectureId: (prefectureId) => {
    // 市区町村が選択されている場合で都道府県が現在選択されている都道府県と異なる場合、市区町村をリセットする
    if (get().cityId !== '' && get().prefectureId !== prefectureId) {
      get().setCityId('')
      get().setCityKey(+new Date())
    }

    set({ prefectureId })
    get().setAnableSelectCities(
      CITY.filter((city) => city.prefectureId === Number(prefectureId)).map((city) => ({
        id: city.id.toString(),
        value: city.value,
      }))
    )
  },

  prefKey: 0,
  setPrefKey: () => set({ prefKey: +new Date() }),

  anableSelectCities: [],
  setAnableSelectCities: (anableSelectCities) => set({ anableSelectCities }),

  cityId: '',
  setCityId: (cityId) => set({ cityId }),

  cityKey: 0,
  setCityKey: () => set({ cityKey: +new Date() }),

  keyword: '',
  setKeyword: (keyword) => set({ keyword }),

  reset: () => {
    get().setPrefectureId('')
    get().setCityId('')
    get().setKeyword('')
    get().setPrefKey(+new Date())
    get().setCityKey(+new Date())
  },
}))

export default useGymSearch

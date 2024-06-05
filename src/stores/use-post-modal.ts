import { create } from 'zustand'

import { DateSearchItem, StatusSearchItem } from '@/components/mypage/common/post-search-requirements'

type PostModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: React.ReactNode
  setContent: (content: React.ReactNode) => void
  step: number
  setStep: (step: number) => void

  // step1の入力値を保持するためのstateを追加
  date: Date | undefined
  setDate: (date: Date | undefined) => void
  time: string | undefined
  setTime: (time: string | undefined) => void

  // step2の入力値を保持するためのstateを追加 ※DBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  prefectureId: number | undefined
  setPrefectureId: (prefectureId: number | undefined) => void
  cityId: number | undefined
  setCityId: (cityId: number | undefined) => void
  lat: number | undefined
  setLat: (selectedLat: number | undefined) => void
  lng: number | undefined
  setLng: (selectedLng: number | undefined) => void

  // step3の入力値を保持するためのstateを追加
  title: string | undefined
  setTitle: (prefectureId: string | undefined) => void
  place: string | undefined
  setPlace: (prefectureId: string | undefined) => void
  postCategories: number[]
  setPostCategories: (postCategories: number[]) => void

  // 入力値の初期化
  reset: () => void
}

const usePostModal = create<PostModal>((set, get) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => {
    // [Tips] zustandのget()メソッドを使って現在の状態の値を取得する -> Modalを閉じるときにcontentに何か値が入っていたらnullにする
    const { content } = get()

    if (content) {
      set({ content: null })
    }

    set({ isOpen: false })
  },
  content: null,
  setContent: (content: React.ReactNode) => set({ content }),
  step: 1,
  setStep: (step: number) => set({ step }),

  // step1の入力値を保持するためのstateを追加
  date: undefined,
  setDate: (date: Date | undefined) => set({ date }),
  time: undefined,
  setTime: (time: string | undefined) => set({ time }),

  // step２の入力値を保持するためのstateを追加 ※DBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  prefectureId: undefined,
  setPrefectureId: (prefectureId: number | undefined) => set({ prefectureId }),
  cityId: undefined,
  setCityId: (cityId: number | undefined) => set({ cityId }),
  lat: undefined,
  setLat: (lat: number | undefined) => set({ lat }),
  lng: undefined,
  setLng: (lng: number | undefined) => set({ lng }),

  // step3の入力値を保持するためのstateを追加
  title: undefined,
  setTitle: (title: string | undefined) => set({ title }),
  place: undefined,
  setPlace: (place: string | undefined) => set({ place }),
  postCategories: [],
  setPostCategories: (postCategories: number[]) => set({ postCategories }),

  // 入力値の初期化
  reset: () => {
    set({
      date: undefined,
      time: undefined,
      prefectureId: undefined,
      cityId: undefined,
      title: undefined,
      place: undefined,
      postCategories: [],
    })
  },
}))

export default usePostModal

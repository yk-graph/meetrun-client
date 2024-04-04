import { create } from 'zustand'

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
  prefectureId: string | undefined
  setPrefectureId: (prefectureId: string | undefined) => void
  cityId: string | undefined
  setCityId: (cityId: string | undefined) => void

  // step3の入力値を保持するためのstateを追加
  title: string | undefined
  setTitle: (prefectureId: string | undefined) => void
  place: string | undefined
  setPlace: (prefectureId: string | undefined) => void
  postCategories: number[]
  setPostCategories: (postCategories: number[]) => void

  // 入力値の初期化
  reset: () => void

  // 絞り込み
  dateTerm: 'today' | 'tomorrow' | 'week' | 'month' | 'all'
  setDateTerm: (dateTerm: 'today' | 'tomorrow' | 'week' | 'month' | 'all') => void
  statusTerm: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL'
  setStatusTerm: (statusTerm: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL') => void
}

const usePostModal = create<PostModal>((set, get) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => {
    // [Tips] zustandのget()メソッドを使って現在の状態の値を取得する -> Modalを閉じるときにcontentに何か値が入っていたらnullにする
    if (get().content) {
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
  setPrefectureId: (prefectureId: string | undefined) => set({ prefectureId }),
  cityId: undefined,
  setCityId: (cityId: string | undefined) => set({ cityId }),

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

  // 絞り込み
  dateTerm: 'today',
  setDateTerm: (dateTerm: 'today' | 'tomorrow' | 'week' | 'month' | 'all') => set({ dateTerm }),
  statusTerm: 'OPEN',
  setStatusTerm: (statusTerm: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL') => set({ statusTerm }),
}))

export default usePostModal

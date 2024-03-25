import { create } from 'zustand'

type PostEditModal = {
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
  // DBに格納する時はDate型の値を格納するのでDate型で定義
  startDate: Date | undefined
  setStartDate: (startDate: Date | undefined) => void

  // step2の入力値を保持するためのstateを追加 ※DBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  prefectureId: string | undefined
  setPrefectureId: (prefectureId: string | undefined) => void
  cityId: string | undefined
  setCityId: (cityId: string | undefined) => void

  // step3の入力値を保持するためのstateを追加 ※カテゴリーの値をDBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  title: string
  setTitle: (prefectureId: string) => void
  place: string
  setPlace: (prefectureId: string) => void
  postCategories: string[] | undefined
  setPostCategories: (postCategories: string[] | undefined) => void
}

const usePostEditModal = create<PostEditModal>((set, get) => ({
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
  // DBに格納する時はDate型の値を格納するのでDate型で定義
  startDate: undefined,
  setStartDate: (startDate: Date | undefined) => set({ startDate }),

  // step２の入力値を保持するためのstateを追加 ※DBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  prefectureId: undefined,
  setPrefectureId: (prefectureId: string | undefined) => set({ prefectureId }),
  cityId: undefined,
  setCityId: (cityId: string | undefined) => set({ cityId }),

  // step3の入力値を保持するためのstateを追加 ※カテゴリーの値をDBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  title: '',
  setTitle: (title: string) => set({ title }),
  place: '',
  setPlace: (place: string) => set({ place }),
  postCategories: undefined,
  setPostCategories: (postCategories: string[] | undefined) => set({ postCategories }),
}))

export default usePostEditModal

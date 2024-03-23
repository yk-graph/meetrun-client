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

  // step2の入力値を保持するためのstateを追加 ※DBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  prefectureId: string | undefined
  setPrefectureId: (prefectureId: string | undefined) => void
  cityId: string | undefined
  setCityId: (cityId: string | undefined) => void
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

  // step２の入力値を保持するためのstateを追加 ※DBに格納するのはnumber型だがSelectフォームで渡ってくるのはstring型なのでstring型で定義
  prefectureId: undefined,
  setPrefectureId: (prefectureId: string | undefined) => set({ prefectureId }),
  cityId: undefined,
  setCityId: (cityId: string | undefined) => set({ cityId }),
}))

export default usePostEditModal

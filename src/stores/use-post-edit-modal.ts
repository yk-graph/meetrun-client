import { create } from 'zustand'

type PostEditModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: React.ReactNode
  setContent: (content: React.ReactNode) => void
  step: number
  setStep: (step: number) => void

  // 入力値を保持するためのstateを追加
  date: Date | undefined
  setDate: (date: Date | undefined) => void
  time: string | undefined
  setTime: (time: string | undefined) => void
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

  // 入力値を保持するためのstateを追加
  date: undefined,
  setDate: (date: Date | undefined) => set({ date }),
  time: undefined,
  setTime: (time: string | undefined) => set({ time }),
}))

export default usePostEditModal

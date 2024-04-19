import { create } from 'zustand'

type ProfileEditModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: React.ReactNode
  setContent: (content: React.ReactNode) => void
}

const useProfileEditModal = create<ProfileEditModal>((set, get) => ({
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
}))

export default useProfileEditModal

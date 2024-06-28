import { create } from 'zustand'

type UserSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: React.ReactNode
  setContent: (content: React.ReactNode) => void
}

const useUserSearchModal = create<UserSearchModal>((set, get) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  content: null,
  setContent: (content: React.ReactNode) => set({ content }),
}))

export default useUserSearchModal

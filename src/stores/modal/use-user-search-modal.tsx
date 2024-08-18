import { ReactNode } from 'react'
import { create } from 'zustand'

type UserSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: ReactNode
  setContent: (content: ReactNode) => void
}

const useUserSearchModal = create<UserSearchModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  content: null,
  setContent: (content: ReactNode) => set({ content }),
}))

export default useUserSearchModal

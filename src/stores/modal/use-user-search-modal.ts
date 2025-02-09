import { create } from 'zustand'

type UserSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
}

export const useUserSearchModal = create<UserSearchModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}))

import { create } from 'zustand'

type ContentSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
}

export const useContentSearchModal = create<ContentSearchModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}))

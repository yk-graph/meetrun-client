import { create } from 'zustand'

type EntryModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: React.ReactNode
  setContent: (content: React.ReactNode) => void
}

export const useEntryModal = create<EntryModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  content: null,
  setContent: (content) => set({ content }),
}))

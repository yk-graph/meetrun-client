import { create } from 'zustand'

type ProgramSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
}

export const useProgramSearchModal = create<ProgramSearchModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}))

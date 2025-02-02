import { create } from 'zustand'

type ProgramModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
}

export const useProgramModal = create<ProgramModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}))

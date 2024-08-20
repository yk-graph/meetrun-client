import { ReactNode } from 'react'
import { create } from 'zustand'

type GymSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: ReactNode
  setContent: (content: ReactNode) => void
}

const useGymSearchModal = create<GymSearchModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  content: null,
  setContent: (content: ReactNode) => set({ content }),
}))

export default useGymSearchModal

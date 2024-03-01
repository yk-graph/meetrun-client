import { create } from 'zustand'

type ProfileEditModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
}

const useProfileEditModal = create<ProfileEditModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}))

export default useProfileEditModal

import { create } from 'zustand'

type ChatModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  type: 'new' | 'edit'
  setType: (type: 'new' | 'edit') => void
  userId: string
  setUserId: (userId: string) => void
  eventId: string
  setEventId: (eventId: string) => void
}

export const useChatModal = create<ChatModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  type: 'new',
  setType: (type) => set({ type }),
  userId: '',
  setUserId: (userId) => set({ userId }),
  eventId: '',
  setEventId: (eventId) => set({ eventId }),
}))

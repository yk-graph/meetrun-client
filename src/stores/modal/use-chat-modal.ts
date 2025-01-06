import { create } from 'zustand'

type ChatModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  type: 'new' | 'edit'
  setType: (type: 'new' | 'edit') => void
  userId: string // 現在ログインしているユーザー(チャットを送ろうとしているユーザー)
  setUserId: (userId: string) => void
  eventId: string // チャットで質問を送るイベントID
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

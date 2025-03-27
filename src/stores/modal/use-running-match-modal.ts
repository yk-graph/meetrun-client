import { create } from 'zustand'

type RunningMatchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  userId?: string // リクエストを送ったユーザーID
  targetId?: string // リクエストを受けたユーザーID
  setUserId: (userId: string) => void
  setTargetId: (targetId: string) => void
}

export const useRunningMatchModal = create<RunningMatchModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  userId: undefined,
  targetId: undefined,
  setUserId: (userId: string) => set({ userId }),
  setTargetId: (targetId: string) => set({ targetId }),
}))

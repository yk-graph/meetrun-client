import { ContentResponse } from '@/types'
import { create } from 'zustand'

type EntryContentModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  userId?: string
  setUserId: (userId: string) => void
  content?: ContentResponse
  setContent: (content: ContentResponse) => void
}

export const useEntryContentModal = create<EntryContentModal>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  userId: undefined,
  setUserId: (userId: string) => set({ userId }),
  content: undefined,
  setContent: (content: ContentResponse) => set({ content }),
}))

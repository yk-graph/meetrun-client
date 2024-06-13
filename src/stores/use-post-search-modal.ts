import { create } from 'zustand'

type PostSearchModal = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  content: React.ReactNode
  setContent: (content: React.ReactNode) => void

  // 検索条件
  date: Date | undefined
  setDate: (date: Date | undefined) => void
  selectedPrefecture: string | undefined
  setPrefecture: (prefecture: string | undefined) => void
  prefectureKey: number
  setPrefectureKey: (prefectureKey: number) => void
  selectedCity: string | undefined
  setCity: (city: string | undefined) => void
  cityKey: number
  setCityKey: (cityKey: number) => void
}

const usePostSearchModal = create<PostSearchModal>((set, get) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  content: null,
  setContent: (content: React.ReactNode) => set({ content }),

  // 検索条件
  date: undefined,
  setDate: (date: Date | undefined) => set({ date }),
  selectedPrefecture: undefined,
  setPrefecture: (selectedPrefecture: string | undefined) => set({ selectedPrefecture }),
  prefectureKey: +new Date(),
  setPrefectureKey: (prefectureKey: number) => set({ prefectureKey }), // [Tips] Shadcnでselectの初期状態にする時に必要 ex) https://github.com/shadcn-ui/ui/discussions/638
  selectedCity: undefined,
  setCity: (selectedCity: string | undefined) => set({ selectedCity }),
  cityKey: +new Date() + 1000, // [Tips] prefectureKeyと同じ値にすると初期値が変わらないので違う値(+1000)をセット
  setCityKey: (cityKey: number) => set({ cityKey }),
}))

export default usePostSearchModal

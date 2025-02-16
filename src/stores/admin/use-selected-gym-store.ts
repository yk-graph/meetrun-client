import { create } from 'zustand'

type SelectedGymStore = {
  gymIds: string[] // 選択されたジムのID
  updateSelectedGymIds: (gymIds: string) => void // ジムのcheckboxが選択されるごとにtriggerされる関数
  selectAllGyms: (gymIds: string[]) => void // 一括選択ボタンが押された時にtriggerされる関数
  clearAllGyms: () => void // 一括解除ボタンが押された時にtriggerされる関数
}

// Tips: set関数の引数に現在の状態を受け取るstateを指定することで現在の状態を参照できる
export const useSelectedGymStore = create<SelectedGymStore>((set) => ({
  gymIds: [],

  updateSelectedGymIds: (gymIds) =>
    set((state) => ({
      gymIds: state.gymIds.includes(gymIds) ? state.gymIds.filter((id) => id !== gymIds) : [...state.gymIds, gymIds],
    })),

  selectAllGyms: (gymIds) => set(() => ({ gymIds })),

  clearAllGyms: () => set(() => ({ gymIds: [] })),
}))

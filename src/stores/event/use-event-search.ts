import { PROGRAM_CATEGORY } from '@/constants'
import { Category } from '@prisma/client'
import { create } from 'zustand'

export const whenOptions = [
  { label: '今日', value: 'today' },
  { label: '明日', value: 'tomorrow' },
  { label: '土曜', value: 'saturday' },
  { label: '日曜', value: 'sunday' },
] as const

export const categoryOptions = Object.entries(PROGRAM_CATEGORY).map(
  ([key, value]) =>
    ({
      label: value,
      value: key as Category,
    } as const)
)

const convertWhenToDate = (when: (typeof whenOptions)[number]['value']) => {
  const date = new Date()

  switch (when) {
    case 'today':
      return date
    case 'tomorrow':
      date.setDate(date.getDate() + 1)
      return date
    case 'saturday':
      // 選択した日が金曜日の場合は翌週の土曜日を返す
      if (date.getDay() === 5) {
        date.setDate(date.getDate() + 8)
        return date
      }
      // 選択した日が土曜日の場合は次の土曜日を返す
      if (date.getDay() === 6) {
        date.setDate(date.getDate() + 7)
        return date
      }
      date.setDate(date.getDate() + (6 - date.getDay()))
      return date
    case 'sunday':
      // 選択した日が土曜日の場合は翌週の日曜日を返す
      if (date.getDay() === 6) {
        date.setDate(date.getDate() + 8)
        return date
      }
      // 選択した日が日曜日の場合は次の日曜日を返す
      if (date.getDay() === 0) {
        date.setDate(date.getDate() + 7)
        return date
      }
      date.setDate(date.getDate() + (7 - date.getDay()))
      return date
  }
}

type EventSearch = {
  when?: (typeof whenOptions)[number]['value'] // Tips: 既存の配列オブジェクトからUNION型を作る方法
  setWhen: (when: (typeof whenOptions)[number]['value'] | undefined) => void
  date?: Date
  setDate: (date: Date | undefined) => void
  cityCode?: string
  setCityCode: (cityCode: string | undefined) => void
  category?: Category
  setCategory: (category: Category | undefined) => void
}

export const useEventSearch = create<EventSearch>((set, get) => ({
  when: undefined,
  setWhen: (when) => {
    if (!when) {
      set({ when })
      return
    }

    const currentDate = get().date
    const selectedDate = convertWhenToDate(when)

    if (!currentDate || currentDate.toDateString() !== selectedDate.toDateString()) {
      set({ when })
      set({ date: selectedDate })
    }
  },
  date: undefined,
  setDate: (date) => set({ date }),
  cityCode: undefined,
  setCityCode: (cityCode) => set({ cityCode }),
  category: undefined,
  setCategory: (category) => set({ category }),
}))

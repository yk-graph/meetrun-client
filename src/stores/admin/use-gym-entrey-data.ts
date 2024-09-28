import { create } from 'zustand'

import { FetchGymEntryType } from '@/types'
import { GymEntryStatus } from '@prisma/client'

type GymEntreyData = {
  gymEntries: FetchGymEntryType[]
  setGymEntries: (gymEntries: FetchGymEntryType[]) => void

  statusType: GymEntryStatus[] | undefined
  setStatusType: (statusType: GymEntryStatus[] | undefined) => void
}

const useGymEntreyData = create<GymEntreyData>((set, get) => ({
  gymEntries: [],
  setGymEntries: (gymEntries) => set({ gymEntries }),

  statusType: undefined,
  setStatusType: (statusType) => set({ statusType }),
}))

export default useGymEntreyData

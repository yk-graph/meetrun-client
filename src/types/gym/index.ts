import { Gym, GymProgram, User } from '@prisma/client'

import { PositionType } from '@/types'

export type GymLocationType = {
  id: Gym['id']
  name: Gym['name']
  coverImage: Gym['coverImage']
  position: PositionType
}

export type GetGymLocationsResult = {
  data: GymLocationType[] | []
  success: boolean
}

export type GetGymResult = Gym & {
  gymPrograms: GymProgram[]
  staffs: {
    user: User
  }[]
}

export type GymIndexWithStaffs = Gym & {
  staffs: {
    user: User
  }[]
}

export type GymIndexSearchParams = {
  searchParams: {
    prefectureCode?: string
    cityCodes?: string[]
    programIds?: string[]
    staffIds?: string[]
    keyword?: string
    page?: string
  }
}

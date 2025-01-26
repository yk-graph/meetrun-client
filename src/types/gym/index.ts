import { Gym, GymStation, User } from '@prisma/client'

export type GymIndexSearchParams = {
  prefectureCode?: string
  cityCodes?: string[]
  lineCode?: string
  stationCodes?: string[]
  staffId?: string
  keyword?: string
  page?: string
  order?: 'desc' | 'asc'
}

export type GymIndexResponse = Gym & {
  staffs: {
    user: User
  }[]
  stations: GymStation[]
}

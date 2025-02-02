import { Content, Gym, GymRecommend, GymStation, User } from '@prisma/client'

export type GymIndexSearchParams = {
  prefectureCode?: string
  cityCodes?: string[]
  lineCode?: string
  stationCodes?: string[]
  staffId?: string
  keyword?: string
  lat?: string
  lng?: string
  page?: string
  order?: 'desc' | 'asc'
}

export type GymIndexResponse = Gym & {
  staffs: {
    user: User
  }[]
  stations: GymStation[]
  contents: Content[]
}

export type GymResponse = Gym & {
  staffs: {
    user: User
  }[]
  stations: GymStation[]
  recommends: GymRecommend[]
}

export type GymLocation = {
  id: Gym['id']
  imageUrl: Gym['imageUrl']
  location: Gym['location']
  position: {
    lat: number
    lng: number
  }
}

export type GetGymLocationsResult = {
  data: GymLocation[] | []
  success: boolean
}

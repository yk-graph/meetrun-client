import { Content, Gym, GymRecommend, GymStation } from '@prisma/client'

import { UserType } from '@/types'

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
  take?: string
  order?: 'desc' | 'asc'
}

export type GymIndexResponse = Gym & {
  staffs: {
    user: UserType
  }[]
  stations: GymStation[]
  contents: Content[]
}

export type GymResponse = Gym & {
  staffs: {
    user: UserType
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

export type AdminGymAreaPanelType = Record<
  number,
  {
    prefectureCode: number
    total: number
    gyms: GymIndexResponse[]
  }
>

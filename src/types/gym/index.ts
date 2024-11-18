import { Gym } from '@prisma/client'

import { LocationType } from '@/types'

export type GymLocationType = {
  id: Gym['id']
  name: Gym['name']
  coverImage: Gym['coverImage']
  location: LocationType
}

export type GetGymLocationsResult = {
  data: GymLocationType[] | []
  success: boolean
}

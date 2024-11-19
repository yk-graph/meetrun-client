import { Gym } from '@prisma/client'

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

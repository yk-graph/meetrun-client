import { Gym } from '@prisma/client'

import { UserType } from '@/types'

export type StaffIndexResponse = {
  gymId: string
  userId: string
  gym: Gym
  user: UserType
}

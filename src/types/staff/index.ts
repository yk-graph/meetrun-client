import { Gym, User } from '@prisma/client'

export type StaffIndexResponse = {
  gymId: string
  userId: string
  gym: Gym
  user: User
}

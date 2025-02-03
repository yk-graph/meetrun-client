import { Content, Gym, Program } from '@prisma/client'

import { GymIndexResponse, ProgramIndexResponse } from '@/types'

export type ContentIndexResponse = Content & {
  gym: GymIndexResponse
  program: ProgramIndexResponse
}

export type ContentResponse = Content & {
  gym: Gym
  program: Program
}

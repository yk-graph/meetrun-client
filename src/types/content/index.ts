import { Content, Gym } from '@prisma/client'

import { ProgramIndexResponse } from '@/types'

export type ContentIndexResponse = Content & {
  gym: Gym
  program: ProgramIndexResponse
}

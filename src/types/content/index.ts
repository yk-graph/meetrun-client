import { Content } from '@prisma/client'

import { GymIndexResponse, ProgramIndexResponse } from '@/types'

export type ContentIndexResponse = Content & {
  gym: GymIndexResponse
  program: ProgramIndexResponse
}

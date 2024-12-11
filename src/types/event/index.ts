import { Entry, Event, User } from '@prisma/client'

import { GymProgramResult } from '@/types'

export type EventResult = Event & {
  entries: (Entry & {
    user: User
  })[]
  gymProgram: GymProgramResult
}

import { Entry, Event, Gym } from '@prisma/client'
import { GetProgramsResult } from '@/types'

export type EntryResult = Entry & {
  event: Event & {
    gymProgram: {
      program: GetProgramsResult
      gym: Gym
    }
  }
}

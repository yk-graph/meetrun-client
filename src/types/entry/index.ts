import { Entry, Event, Gym, Program } from '@prisma/client'

export type EntryResult = Entry & {
  event: Event & {
    gymProgram: {
      program: Program
      gym: Gym
    }
  }
}

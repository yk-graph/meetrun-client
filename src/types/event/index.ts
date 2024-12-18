import { Entry, Event, Gym, Note, Program, User } from '@prisma/client'

export type EventResult = Event & {
  entries: (Entry & {
    user: User
  })[]
  gymProgram: {
    program: Program & {
      creator: User
      notes: Note[]
    }
    gym: Gym
  }
}

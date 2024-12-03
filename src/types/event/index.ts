import { Entry, Event, Program, User } from '@prisma/client'

export type EventResult = Event & {
  entries: (Entry & {
    user: User
  })[]
  gymProgram: {
    program: Program
  }
}

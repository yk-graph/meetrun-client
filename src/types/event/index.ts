import { Entry, Event, Gym, Program, User } from '@prisma/client'

export type EventResult = Event & {
  entries: (Entry & {
    user: User
  })[]
  gymProgram: {
    program: Program
    gym: Gym
  }
}

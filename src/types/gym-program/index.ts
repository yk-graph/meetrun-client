import { Event, Gym, GymProgram, Note, Program, User } from '@prisma/client'

export type GymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    notes: Note[]
  }
  gym: Gym
  events: Event[]
}

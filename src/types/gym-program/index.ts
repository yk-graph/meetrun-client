import { Gym, GymProgram, Note, Program, Schedule, User } from '@prisma/client'

export type GymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    notes: Note[]
    schedule?: Schedule | null
  }
  gym: Gym
}

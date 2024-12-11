import { Gym, Program, Note, User } from '@prisma/client'

export type GetProgramsResult = Program & {
  gymPrograms: {
    gym: Gym
  }[]
  notes: Note[]
  creator: User
}

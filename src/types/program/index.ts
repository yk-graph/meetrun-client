import { Gym, Program, ProgramNote, ProgramSchedule, User } from '@prisma/client'

export type GetProgramsResult = Program & {
  gymPrograms: {
    gym: Gym
  }[]
  schedules: ProgramSchedule[]
  notes: ProgramNote[]
  creator: User
}

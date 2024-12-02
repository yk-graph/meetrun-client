import { Event, GymProgram, Program, ProgramNote, ProgramSchedule, User } from '@prisma/client'

export type RegularGymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    schedules: ProgramSchedule[]
    notes: ProgramNote[]
  }
}

export type RequestGymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    notes: ProgramNote[]
  }
}

export type SpotGymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    notes: ProgramNote[]
  }
  events: Event[]
}

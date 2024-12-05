import { Event, Gym, GymProgram, Program, ProgramNote, ProgramSchedule, User } from '@prisma/client'

export type RegularGymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    schedules: ProgramSchedule[]
    notes: ProgramNote[]
  }
  gym: Gym
}

export type RequestGymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    notes: ProgramNote[]
  }
  gym: Gym
}

export type SpotGymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    notes: ProgramNote[]
  }
  gym: Gym
  events: Event[]
}

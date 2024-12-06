import { Event, Gym, GymProgram, Program, ProgramNote, ProgramSchedule, User } from '@prisma/client'

export type GymProgramResult = GymProgram & {
  program: Program & {
    creator: User
    schedules: ProgramSchedule[]
    notes: ProgramNote[]
  }
  gym: Gym
}

export type PublishGymProgramsResult = Program & {
  event?: Event
  creator: User
  gymId: string
  startAt: Date | null
  limitAt: Date | null
}

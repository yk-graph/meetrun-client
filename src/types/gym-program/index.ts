import { Event, Gym, GymProgram, Note, Program, User } from '@prisma/client'
import { GetProgramsResult } from '../program'

export type GymProgramResult = GymProgram & {
  program: GetProgramsResult
  gym: Gym
  events: Event[]
}

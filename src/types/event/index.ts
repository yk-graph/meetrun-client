import { Event, Program } from '@prisma/client'

export type EventResult = Event & {
  gymProgram: {
    program: Program
  }
}

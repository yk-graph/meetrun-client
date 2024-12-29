import { Entry, Event, Gym, Program } from '@prisma/client'

export type EntryResult = Entry & {
  event: Event & {
    gymProgram: {
      program: Program
      gym: Gym
    }
  }
}

export type PostEntryReturnType = {
  gymId: string
  gymName: string
  programId: string
  programTitle: string
  creatorEmail: string
  userId: string
  userName: string
  calenderCode: string
  startAtString: string
  sameAreaUsers: {
    id: string
    email: string
    name: string
  }[]
}

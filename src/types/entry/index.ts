import { Entry, Gym, Program } from '@prisma/client'

export type EntryAdminIndexResponse = Entry & {
  user: {
    id: string
    name: string
  }
  content: {
    gym: Gym
    program: Program
  }
}

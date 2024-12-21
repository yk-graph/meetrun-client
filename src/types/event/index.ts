import { Category, Entry, Event, Gym, Note, Program, User } from '@prisma/client'

export type EventSearchParams = {
  searchParams: {
    date?: string
    cityCode?: string
    category?: Category
  }
}

export type EventResult = Event & {
  entries: (Entry & {
    user: User
  })[]
  gymProgram: {
    program: Program & {
      creator: User
      notes: Note[]
    }
    gym: Gym
  }
}

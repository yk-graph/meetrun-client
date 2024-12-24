import { Category, Entry, Event, Gym, Note, Program, User } from '@prisma/client'

export type EventSearchParams = {
  searchParams: {
    date?: string
    prefectureCode?: string
    cityCode?: string
    category?: Category
    keyword?: string
    page?: number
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

export type EventSearchResult = {
  count: number
  events: EventResult[]
}

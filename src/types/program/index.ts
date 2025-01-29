import { Category, Program, ProgramNote, User } from '@prisma/client'

export type ProgramIndexSearchParams = {
  creatorId?: string
  category?: Category
  keyword?: string
  page?: string
  order?: 'desc' | 'asc'
}

export type ProgramIndexResponse = Program & {
  creator: User
}

export type ProgramResponse = Program & {
  creator: User
  notes: ProgramNote[]
}

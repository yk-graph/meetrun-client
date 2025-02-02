import { Category, Content, Program, ProgramNote, User } from '@prisma/client'

export type ProgramIndexSearchParams = {
  creatorId?: string
  categories?: string[]
  keyword?: string
  page?: string
  order?: 'desc' | 'asc'
}

export type ProgramIndexResponse = Program & {
  creator: User
  contents: Content[]
}

export type ProgramResponse = Program & {
  creator: User
  notes: ProgramNote[]
}

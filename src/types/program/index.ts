import { Category, Note, Program, User } from '@prisma/client'

export type GetProgramsResult = Program & {
  notes: Note[]
  creator: User
}

export type GetProgramIndexResult = Program & {
  creator: User
}

export type ProgramIndexSearchParams = {
  creatorId?: string
  category?: Category
  keyword?: string
  page?: string
}

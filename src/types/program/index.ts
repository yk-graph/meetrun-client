import { Note, Program, User } from '@prisma/client'

export type GetProgramsResult = Program & {
  notes: Note[]
  creator: User
}

export type GetProgramIndexResult = Program & {
  creator: User
}

export type ProgramIndexSearchParams = {
  creatorId?: string
  keyword?: string
  page?: string
}

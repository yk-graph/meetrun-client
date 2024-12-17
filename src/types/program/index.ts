import { Note, Program, User } from '@prisma/client'

export type GetProgramsResult = Program & {
  notes: Note[]
  creator: User
}

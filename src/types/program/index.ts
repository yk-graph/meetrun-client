import { Program } from '@prisma/client'

export type GetProgramsResult = {
  data: Program[] | []
  success: boolean
}

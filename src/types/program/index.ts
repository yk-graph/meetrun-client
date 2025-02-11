import { Category, Content, Program, ProgramNote } from '@prisma/client'

import { UserType } from '@/types'

export type ProgramIndexSearchParams = {
  creatorId?: string
  categories?: string[]
  keyword?: string
  page?: string
  order?: 'desc' | 'asc'
}

export type ProgramIndexResponse = Program & {
  creator: UserType
  contents: Content[]
}

export type ProgramResponse = Program & {
  creator: UserType
  notes: ProgramNote[]
}

export type AdminProgramCategoryPanelType = Record<
  Category,
  {
    category: Category
    total: number
    programs: ProgramIndexResponse[]
  }
>

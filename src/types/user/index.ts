import { ActiveArea, Age, Gender, Job, User } from '@prisma/client'

export type UserSearchParams = {
  searchParams: {
    gender?: Gender
    age?: Age
    job?: Job
    requireMatching?: boolean
    keyword?: string
    prefectureCode?: string
    cityCode?: string
    page?: number
  }
}

export type UserSearchResult = {
  count: number
  users: GetUserResult[]
}

export type GetUserResult = User & {
  activeAreas: ActiveArea[]
}

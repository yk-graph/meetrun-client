import { ActiveArea, Job, Member, Owner, Supervisor, User } from '@prisma/client'

export type ActionsReturnType = {
  success: boolean
  message: string
  result?: string | null
}

export type CurrentUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
  supervisors: Supervisor[]
  owners: Owner[]
  members: Member[]
}

export type FetchUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
}

export type UserSearchParams = {
  gender?: string | string[]
  age?: string | string[]
  job?: string | string[]
  prefecture?: string // 都道府県は1つしか選択できないようにする
  city?: string | string[]
  keyword?: string // キーワード検索は1つの文字列として扱い、スペース区切りで複数のキーワードを検索できるようにする
  page?: number
}

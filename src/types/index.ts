import {
  ActiveArea,
  Gym,
  GymEntry,
  Job,
  Match,
  Program,
  ProgramEntry,
  ProgramInfo,
  ProgramTimeTable,
  User,
} from '@prisma/client'

export type ActionsReturnType = {
  success: boolean
  message: string
  result?: string | null
}

export type CurrentUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
}

export type FetchUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
}

export type FetchGymType = Gym & {
  entries: (GymEntry & { user: User })[]
}

export type FetchProgramType = Program & {
  entries: ProgramEntry[]
  timeTables: ProgramTimeTable[]
  infos: ProgramInfo[]
  notes: ProgramInfo[]
  user: User
}

export type FetchMatchRequestsType = Match & {
  sender: User
  receiver: User
}

export type UserSearchParams = {
  gender?: string | string[]
  age?: string | string[]
  job?: string | string[]
  prefecture?: string | string[]
  city?: string | string[]
  keyword?: string // キーワード検索は1つの文字列として扱い、スペース区切りで複数のキーワードを検索できるようにする
  page?: number
}

export type GymSearchParams = {
  prefecture?: string | string[]
  city?: string | string[]
  keyword?: string // キーワード検索は1つの文字列として扱い、スペース区切りで複数のキーワードを検索できるようにする
  page?: number
}

export type ProgramSearchParams = {
  prefecture?: string | string[]
  city?: string | string[]
  type?: string | string[]
  keyword?: string // キーワード検索は1つの文字列として扱い、スペース区切りで複数のキーワードを検索できるようにする
  page?: number
}

export type FetchIndexProgram = Program & {
  startDate: Date | null
  endDate: Date | null
  user: User
}

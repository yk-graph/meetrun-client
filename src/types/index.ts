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

// User情報の取得
export type CurrentUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
}
export type FetchUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
}

// Gym情報の取得
export type FetchGymType = Gym & {
  entries: (GymEntry & { user: User })[]
  owner: User | null
}
export type FetchAdminGymType = Gym & {
  owner: User | null
}
export type FetchGymEntryType = GymEntry & {
  gym: Gym
  user: User
}

// Program情報の取得
export type FetchProgramType = Program & {
  entries: (ProgramEntry & { user: User })[]
  timeTables: ProgramTimeTable[]
  infos: ProgramInfo[]
  notes: ProgramInfo[]
  creator: User
}
export type FetchIndexProgramType = Program & {
  creator: User
}
export type FetchProgramEntryType = ProgramEntry & {
  program: Program
  user: User
}

// Match情報の取得
export type FetchMatchRequestsType = Match & {
  sender: User
  receiver: User
}

// queryParametersの型定義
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

import { ActiveArea, Entry, Program, Staff, Story, User } from '@prisma/client'

export type UserType = Omit<User, 'password'>

export type UserIndexSearchParams = {
  prefectureCode?: string
  cityCode?: string
  keyword?: string
  page?: string
  take?: string
  order?: 'desc' | 'asc'
}

export type UserIndexResponse = UserType & {
  activeAreas: ActiveArea[]
}

export type UserResponse = UserType & {
  activeAreas: ActiveArea[]
  stories: Story[]
  staffs: Staff[]
  createdPrograms: Program[]
  entries: Entry[]
}

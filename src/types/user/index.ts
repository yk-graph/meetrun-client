import { ActiveArea, Entry, Program, Staff, Story, User } from '@prisma/client'

export type UserType = Omit<User, 'password'>

export type UserIndexSearchParams = {
  keyword?: string
  page?: string
  order?: 'desc' | 'asc'
}

export type UserIndexResult = UserType & {
  activeAreas: ActiveArea[]
}

export type UserResponse = UserType & {
  activeAreas: ActiveArea[]
  stories: Story[]
  staffs: Staff[]
  createdPrograms: Program[]
  entries: Entry[]
}

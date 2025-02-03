import { ActiveArea, Entry, Program, Staff, Story, User } from '@prisma/client'

export type UserType = Omit<User, 'password'>

export type UserResponse = UserType & {
  activeAreas: ActiveArea[]
  stories: Story[]
  staffs: Staff[]
  createdPrograms: Program[]
  entries: Entry[]
}

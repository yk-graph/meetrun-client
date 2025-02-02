import { ActiveArea, Entry, Program, Staff, Story, User } from '@prisma/client'

export type UserResponse = User & {
  activeAreas: ActiveArea[]
  stories: Story[]
  staffs: Staff[]
  createdPrograms: Program[]
  entries: Entry[]
}

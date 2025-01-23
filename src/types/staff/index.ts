import { Staff, User } from '@prisma/client'

export type GetStaffUser = Staff & {
  user: User
}

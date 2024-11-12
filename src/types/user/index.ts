import { User } from '@prisma/client'

export type GetUserResult = {
  user: User | null
  success: boolean
}

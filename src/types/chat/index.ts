import { Chat, User } from '@prisma/client'

export type ChatResult = Chat & {
  user: User
}

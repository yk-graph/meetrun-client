import { Chat, User } from '@prisma/client'

export type ChatResult = Chat & {
  user: User
}

export type NewChatMessageType = {
  linkPath: string
  targetEmails: string[]
}

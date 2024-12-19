import { ActiveArea, User } from '@prisma/client'

export type GetUserResult = User & {
  activeAreas: ActiveArea[]
}

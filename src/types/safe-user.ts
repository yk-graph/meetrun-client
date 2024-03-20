import { ActiveArea, Job, User } from '@prisma/client'

export type SafeUser = Omit<User, 'password'> & {
  jobs?: Job[]
  activeAreas?: ActiveArea[]
}

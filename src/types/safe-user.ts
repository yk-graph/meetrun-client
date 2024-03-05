import { ActiveArea, Job, User } from '@prisma/client'

export type SafeUser = Omit<User, 'password'> & {
  password: string
  jobs?: Job[]
  activeAreas?: ActiveArea[]
}

import { ActiveArea, Job, Member, Owner, Supervisor, User } from '@prisma/client'

export type ActionsReturnType = {
  success: boolean
  message: string
  result?: string | null
}

export type CurrentUserType = User & {
  activeAreas: ActiveArea[]
  jobs: Job[]
  supervisors: Supervisor[]
  owners: Owner[]
  members: Member[]
}

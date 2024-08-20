'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { CurrentUserType } from '@/types'

export const getCurrentUser = async (): Promise<CurrentUserType | null> => {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    return null
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        activeAreas: true,
        jobs: true,
        staffs: true,
        supervisors: true,
        members: true,
      },
    })

    return user
  } catch {
    return null
  }
}

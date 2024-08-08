'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const getCurrentUser = async () => {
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
        supervisors: true,
        owners: true,
        members: true,
      },
    })

    return user
  } catch {
    return null
  }
}

'use server'

import { User } from '@prisma/client'

import { prisma } from '@/lib/prisma'

export const getUsersByName = async (name: string): Promise<Pick<User, 'id' | 'name'>[] | null> => {
  try {
    const user = await prisma.user.findMany({
      where: {
        name: {
          contains: name,
        },
      },
      select: {
        id: true,
        name: true,
      },
    })

    return user
  } catch {
    return null
  }
}

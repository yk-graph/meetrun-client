'use server'

import { User } from '@prisma/client'

import { prisma } from '@/lib/prisma'

export const getAllUserIds = async (): Promise<Pick<User, 'id'>[] | null> => {
  try {
    const userIds = await prisma.user.findMany({
      select: {
        id: true,
      },
    })

    return userIds
  } catch {
    return null
  }
}

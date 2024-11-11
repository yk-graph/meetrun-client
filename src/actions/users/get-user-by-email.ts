'use server'

import { User } from '@prisma/client'

import { prisma } from '@/lib/prisma'

export const getUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    })

    return user
  } catch {
    return null
  }
}

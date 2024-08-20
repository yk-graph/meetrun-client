'use server'

import { prisma } from '@/lib/prisma'
import { utcToJst } from '@/utils'

export const getGymById = async (id: string) => {
  try {
    const gym = await prisma.gym.findUnique({
      where: {
        id,
      },
      include: {
        gymPrograms: {
          select: {
            program: {
              select: {
                id: true,
                title: true,
                imageUrl: true,
                message: true,
                category: {
                  select: {
                    label: true,
                  },
                },
                supervisor: {
                  select: {
                    user: {
                      select: {
                        avatarUrl: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        staffs: {
          select: {
            user: true,
          },
        },
        members: true,
      },
    })

    return gym
  } catch {
    return null
  }
}

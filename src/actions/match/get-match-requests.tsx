'use server'

import { FetchMatchRequestsType } from '@/types'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const getMatchRequests = async (): Promise<FetchMatchRequestsType[] | null> => {
  const session = await auth()

  // セッションがない場合はnullを返す
  if (!session) {
    return null
  }

  try {
    const matchRequests = await prisma.match.findMany({
      where: {
        OR: [
          {
            senderId: session.user.id,
          },
          {
            receiverId: session.user.id,
          },
        ],
      },
      include: {
        sender: true,
        receiver: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return matchRequests
  } catch (error) {
    return null
  }
}

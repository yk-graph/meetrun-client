import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { GetUserResult } from '@/types'

export const getCurrentUser = async (): Promise<GetUserResult> => {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    return {
      user: null,
      success: false,
    }
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    })

    return {
      user,
      success: true,
    }
  } catch {
    return {
      user: null,
      success: false,
    }
  }
}

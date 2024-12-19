'use server'

import jwt from 'jsonwebtoken'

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

export const getUserByEmail = async (email: string): Promise<GetUserResult> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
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

export const getUserById = async (id: string): Promise<GetUserResult> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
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

export const getUserByToken = async (token: string): Promise<GetUserResult> => {
  try {
    const now = new Date()

    const activateToken = await prisma.activateToken.findFirst({
      where: {
        token,
      },
      include: {
        user: true,
      },
    })

    // パラメーターのtokenが存在しないケース
    if (!activateToken) {
      return {
        user: null,
        success: false,
      }
    }

    // トークンの有効期限が切れているケース
    if (activateToken.expiredAt <= now) {
      return {
        user: null,
        success: false,
      }
    }

    // Tips: tokenをdecodeして、payloadに含まれている email の値を取得する ★重要!!API側のsecretと同じ値を指定する
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { email: string }

    // ユーザーのメールアドレスが一致しないケース
    if (decoded.email !== activateToken.user.email) {
      return {
        user: null,
        success: false,
      }
    }

    return {
      user: activateToken.user,
      success: true,
    }
  } catch (error) {
    console.error('[ERROR] getUserByToken >>>', error)
    return {
      user: null,
      success: false,
    }
  }
}

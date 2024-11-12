'use server'

import jwt from 'jsonwebtoken'

import { prisma } from '@/lib/prisma'
import { GetUserResult } from '@/types/user'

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

    if (!activateToken) {
      return {
        user: null,
        success: false,
      }
    }

    if (activateToken.expiredAt <= now) {
      return {
        user: null,
        success: false,
      }
    }

    // Tips: tokenをdecodeして、payloadに含まれている email の値を取得する ★重要!!API側のsecretと同じ値を指定する
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { email: string }

    // tokenのemailとDBのemailが一致しているか確認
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

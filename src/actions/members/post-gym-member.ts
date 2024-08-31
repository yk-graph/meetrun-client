'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { utcToJst } from '@/utils'

export const postGymMember = async (gymId: string): Promise<ActionsReturnType> => {
  // const session = await auth()

  // if (!session) {
  //   return {
  //     success: false,
  //     message: 'ログインしてください',
  //   }
  // }

  // try {
  //   const existingMember = await prisma.member.findFirst({
  //     where: {
  //       gymId,
  //       userId: session.user.id,
  //     },
  //   })

  //   if (existingMember) {
  //     return {
  //       success: false,
  //       message: 'すでに入会済みです',
  //     }
  //   }

  //   await prisma.member.create({
  //     data: {
  //       gymId,
  //       userId: session.user.id,
  //       createdAt: utcToJst(new Date()),
  //     },
  //   })

  //   return {
  //     success: true,
  //     message: '入会しました！',
  //   }
  // } catch (error) {
  //   return {
  //     success: false,
  //     message: 'エラーが発生しました。時間をおいて再度お試しください',
  //   }
  // }
  return {
    success: false,
    message: 'エラーが発生しました。時間をおいて再度お試しください',
  }
}

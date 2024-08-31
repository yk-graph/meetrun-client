'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'

export const deleteGymMember = async (gymId: string): Promise<ActionsReturnType> => {
  // const session = await auth()

  // if (!session) {
  //   return {
  //     success: false,
  //     message: 'ログインしてください',
  //   }
  // }

  // try {
  //   const member = await prisma.member.findFirst({
  //     where: {
  //       gymId,
  //       userId: session.user.id,
  //     },
  //   })

  //   if (!member) {
  //     return {
  //       success: false,
  //       message: '既に退会済みです',
  //     }
  //   }

  //   await prisma.member.deleteMany({
  //     where: {
  //       gymId,
  //       userId: session.user.id,
  //     },
  //   })

  //   return {
  //     success: true,
  //     message: '退会しました！',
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

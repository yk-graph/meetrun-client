'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { AdminGymSchema } from '@/validations'

export const updateGym = async (id: string, values: z.infer<typeof AdminGymSchema>): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const isAdmin = session.user.role === 'ADMIN'

  if (!isAdmin) {
    return {
      success: false,
      message: '管理者権限がありません',
    }
  }

  const validatedFields = AdminGymSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { ownerId, prefectureId, cityId, name, description, tagline, imageUrl, location, access, lat, lng } =
    validatedFields.data

  try {
    const existingGym = await prisma.gym.findUnique({
      where: { id },
    })

    if (!existingGym) {
      return {
        success: false,
        message: '該当のジムが存在しません',
      }
    }

    await prisma.gym.update({
      where: { id },
      data: {
        ownerId: ownerId ? ownerId : null,
        prefectureId: +prefectureId,
        cityId: +cityId,
        name,
        description,
        tagline,
        imageUrl,
        location,
        access,
        lat,
        lng,
      },
    })

    return {
      success: true,
      message: 'ジム情報を更新しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}

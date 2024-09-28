'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { AdminGymSchema } from '@/validations'
import { generateNanoId, formatJstDate } from '@/utils'

export const postGym = async (values: z.infer<typeof AdminGymSchema>): Promise<ActionsReturnType> => {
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
    const existingGym = await prisma.gym.findFirst({
      where: { name },
    })

    if (existingGym) {
      return {
        success: false,
        message: '同じ名前のジムが既に存在するため、別の名前で登録してください',
      }
    }

    await prisma.gym.create({
      data: {
        id: generateNanoId(),
        ownerId,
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
        createdAt: formatJstDate(new Date()),
        updatedAt: formatJstDate(new Date()),
      },
    })

    return {
      success: true,
      message: 'ジム作成しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}

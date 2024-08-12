'use server'

import * as z from 'zod'

import { CITY } from '@/constants'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { ActiveAreaSchema } from '@/validations'

export const updateActiveArea = async (values: z.infer<typeof ActiveAreaSchema>): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const validatedFields = ActiveAreaSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { prefectures, cities } = validatedFields.data

  const activeAreas = cities.map((city) => ({
    userId: session.user.id,
    prefectureId: CITY.find(({ id }) => id === city)?.prefectureId as number,
    cityId: city,
  }))

  // [Tips] userIdが一致するレコードを一度削除してから新しいレコードを作成したいケース -> deleteMany -> createMany の順番で処理を行う
  try {
    await prisma.activeArea.deleteMany({
      where: { userId: session.user.id },
    })

    await prisma.activeArea.createMany({
      data: activeAreas,
    })

    return {
      success: true,
      message: '更新しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}

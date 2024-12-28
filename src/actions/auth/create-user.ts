'use server'

import { hash } from 'bcryptjs'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { convertCityCodesToActiveAreaData, createErrorResponse, createSuccessResponse } from '@/utils'
import { ActivateUserSchema, ActivateUserSchemaType } from '@/validations'

export const createUser = async (userId: string, values: ActivateUserSchemaType): Promise<ActionResponse<string>> => {
  try {
    const validatedFields = ActivateUserSchema.safeParse(values)

    // サーバーサイド側でエラーを検知してメッセージを返す処理
    if (!validatedFields.success) {
      return createErrorResponse('入力内容が正しくありません', 400)
    }

    const { email, name, password, confirmPassword, gender, age, job, activeAreaCityCodes, requireMatching } =
      validatedFields.data

    if (password !== confirmPassword) {
      return createErrorResponse('パスワードが一致しません', 400)
    }

    // Tips: パスワードのハッシュ化
    const hashedPassword = await hash(password, 10)

    // 入力された活動エリアの市区町村コードをActiveAreaテーブルに適した形に変換
    const activeArea = convertCityCodesToActiveAreaData(activeAreaCityCodes)

    await prisma.$transaction(async (prisma) => {
      // ユーザーの基本情報を更新
      await prisma.user.update({
        where: { id: userId },
        data: {
          email,
          name,
          password: hashedPassword,
          gender,
          age,
          job,
          coverImage: 'image-0.jpg',
          requireMatching,
        },
      })

      // ユーザーの活動エリアを更新
      await prisma.activeArea.deleteMany({
        where: { userId },
      })

      await prisma.activeArea.createMany({
        data: activeArea.map((area) => ({
          userId,
          cityCode: area.cityCode,
          prefectureCode: area.prefectureCode,
        })),
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.USER_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.log('[ERROR] PUT user/[userId]/route.ts >>> ', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

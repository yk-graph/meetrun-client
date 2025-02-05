'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { convertCityCodesToActiveAreaData, createErrorResponse, createSuccessResponse } from '@/utils'
import { type UserSchemaType } from '@/validations'

export const updateUser = async (values: UserSchemaType): Promise<ActionResponse<string>> => {
  try {
    // imageUrl が存在しない場合はエラーを返す
    let updateAvatarUrl: string
    if (!values.currentAvatarUrl) {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    } else if (!values.avatarUrl) {
      updateAvatarUrl = values.currentAvatarUrl
    } else {
      updateAvatarUrl = values.avatarUrl
    }

    // 入力された活動エリアの市区町村コードをActiveAreaテーブルに適した形に変換
    const convertNumberCityCodes = values.activeAreaCityCodes.map(Number)
    const activeArea = convertCityCodesToActiveAreaData(convertNumberCityCodes)

    // Tips: トランザクション処理を実行 | 複数のデータベース操作を一括で処理するための方法
    await prisma.$transaction(async (prisma) => {
      // 1. userを更新する
      await prisma.user.update({
        where: { id: values.id },
        data: {
          name: values.name,
          tel: values.tel,
          role: values.role,
          avatarUrl: updateAvatarUrl,
          coverImage: values.coverImage,
          gender: values.gender,
          age: values.age,
          job: values.job,
          profile: values.profile,
          message: values.message,
          company: values.company,
          position: values.position,
          travel: values.travel ? values.travel.split(/\s+/).join(', ') : undefined, // 空白文字をカンマ区切りに変換
          sport: values.sport ? values.sport.split(/\s+/).join(', ') : undefined, // 空白文字をカンマ区切りに変換
          requireMatching: values.requireMatching,
        },
      })

      // 2. story情報が存在する場合は、story情報を削除して再登録する
      if (values.stories) {
        await prisma.story.deleteMany({
          where: { userId: values.id },
        })
        await prisma.story.createMany({
          data: values.stories.map((story) => ({
            userId: values.id,
            title: story.title,
            content: story.content,
          })),
        })
      }

      // 3. activeArea情報を削除して再登録する
      await prisma.activeArea.deleteMany({
        where: { userId: values.id },
      })
      await prisma.activeArea.createMany({
        data: activeArea.map((area) => ({
          userId: values.id,
          cityCode: area.cityCode,
          prefectureCode: area.prefectureCode,
        })),
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.USER_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateUser >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

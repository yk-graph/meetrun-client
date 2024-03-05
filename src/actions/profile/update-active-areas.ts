'use server'

import * as z from 'zod'
import type { ActiveArea } from '@prisma/client'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { ActiveAreaSchema } from '@/validations'

const updateActiveAreas = async (values: z.infer<typeof ActiveAreaSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = ActiveAreaSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { prefectures, cities } = validatedFields.data

  // CheckBoxのUIを採用しvalueの型がstringになっているためnumber型に変換する
  const prefectureIds = prefectures.map((prefecture) => Number(prefecture))

  let activeAreas: ActiveArea[]

  // cityのidの2桁目,3桁目の値が都道府県のidと一致するデータ構成のため、citiesの値からactiveAreasに送るデータを成形する
  activeAreas = cities
    .map((cityId) => {
      const prefectureId = parseInt(cityId.substring(1, 3)) // 2桁目,3桁目の値を取得 -> 01, 02, 03 のような値は 1, 2, 3 のように整数に変換したいためparseIntを使用
      if (prefectureIds.includes(prefectureId)) {
        return {
          userId: session.user.id,
          prefectureId,
          cityId: parseInt(cityId),
        }
      }
    })
    .filter(Boolean) as ActiveArea[] // [Tips] filter(Boolean)でfalsyな値を除外する

  // [Tips] userIdが一致するレコードを一度削除してから新しいレコードを作成したいケース -> deleteMany -> createMany の順番で処理を行う
  try {
    await db.activeArea.deleteMany({
      where: { userId: session.user.id },
    })

    await db.activeArea.createMany({
      data: activeAreas,
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateActiveAreas

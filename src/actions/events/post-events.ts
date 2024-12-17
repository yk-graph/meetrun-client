'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import { EventSchema, type EventSchemaType } from '@/validations'

// イベントの新規登録処理
export const createEvents = async (
  values: EventSchemaType,
  userId: string,
  gymId: string,
  programId: string
): Promise<ActionResponse<string>> => {
  try {
    const { eventData } = values

    // calendarCodeが存在していないオブジェクトを除外する
    const eventDataHasCalendarCode = eventData.filter((event) => event.calenderCode)

    // calendarCodeが存在していないオブジェクトが存在する場合、エラーメッセージを返す
    const isDuplicateCalendarCode =
      eventDataHasCalendarCode.length === new Set(eventData.map((event) => event.calenderCode)).size

    if (isDuplicateCalendarCode) {
      return createErrorResponse(RESPONSE_MESSAGE.DUPLICATE_CALENDAR_CODE, 400)
    }

    // 開始日時と終了日時の情報を整形する
    const insertEvents = eventDataHasCalendarCode.map((event) => {
      const startAt = new Date(event.date.setHours(Number(event.hour), Number(event.minute))) // 開始日時を設定
      const limitAt = new Date(event.date.setHours(event.date.getHours() - Number(event.limit))) // 開始日時からlimit時間を引いた日時を終了日時とする

      return {
        id: generateNanoId(),
        gymId,
        programId,
        calenderCode: event.calenderCode!,
        eventFee: event.eventFee,
        startAt,
        limitAt,
      }
    })

    await prisma.event.createMany({
      data: insertEvents,
    })

    // イベントの新規登録が完了したら、ユーザーの権限をCREATORに変更する
    await prisma.user.update({
      where: { id: userId },
      data: {
        role: 'CREATOR',
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.EVENT_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createEvents >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

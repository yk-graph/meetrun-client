'use server'

import { NOTICE_TITLE, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse, PostEntryReturnType } from '@/types'
import { convertUTCtoJST, createErrorResponse, createSuccessResponse } from '@/utils'

// エントリー登録処理
export const createEntry = async (
  eventId: string,
  userId: string,
  entryId?: number,
): Promise<ActionResponse<PostEntryReturnType>> => {
  try {
    // イベントの存在チェック
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        gymProgram: {
          include: {
            gym: {
              select: {
                id: true,
                name: true,
              },
            },
            program: {
              select: {
                id: true,
                title: true,
                creator: {
                  select: {
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    })
    if (!event) {
      return createErrorResponse(RESPONSE_MESSAGE.EVENT_NOT_FOUND, 404)
    }

    // 更新処理の場合、エントリーの存在チェック | 新規登録の場合、エントリーの重複チェック
    if (entryId) {
      // entryIdがある === 更新処理
      const entry = await prisma.entry.findUnique({
        where: { id: entryId },
        include: {
          user: {
            select: {
              name: true,
            },
          },
        },
      })
      if (!entry) {
        // 更新したいエントリーが見つからない場合
        return createErrorResponse(RESPONSE_MESSAGE.ENTRY_NOT_FOUND, 404)
      } else {
        // エントリー更新 ※NoticesのDBも更新する
        await prisma.entry.update({
          where: { id: entryId },
          data: {
            entryStatus: 'ENTRY',
            entryAt: new Date(),
            canceledAt: null,
          },
        })

        // Noticesの作成
        await prisma.notice.create({
          data: {
            userId,
            tag: 'ENTRY',
            title: NOTICE_TITLE.ENTRY,
            content: `${convertUTCtoJST(event.startAt!)} | ${event.gymProgram.program.title} @MeetRun${event.gymProgram.gym.name}`,
            linkPath: `gyms/${event.gymId}/${event.programId}/${event.calenderCode}`,
          },
        })

        const returnData: PostEntryReturnType = {
          gymId: event.gymId,
          gymName: event.gymProgram.gym.name,
          programId: event.programId,
          programTitle: event.gymProgram.program.title,
          creatorEmail: event.gymProgram.program.creator.email,
          userId,
          userName: entry.user.name!,
          calenderCode: event.calenderCode,
          startAtString: convertUTCtoJST(event.startAt!),
        }

        return createSuccessResponse(returnData)
      }
    } else {
      // entryIdがない === 新規登録、もしくは一度エントリーしてキャンセルしたケース
      const existingEntry = await prisma.entry.findFirst({
        where: { eventId, userId },
        include: {
          user: {
            select: {
              name: true,
            },
          },
        },
      })
      if (existingEntry) {
        // エントリーが既に存在する場合 === 一度エントリーしてキャンセルしたケース（レコードは存在するがstatusがCANCELになっている場合） ※NoticesのDBも更新する
        // エントリーの更新
        await prisma.entry.update({
          where: { id: existingEntry.id },
          data: {
            entryStatus: 'ENTRY',
            entryAt: new Date(),
            canceledAt: null,
          },
        })

        // Noticesの作成
        await prisma.notice.create({
          data: {
            userId,
            tag: 'ENTRY',
            title: NOTICE_TITLE.ENTRY,
            content: `${convertUTCtoJST(event.startAt!)} | ${event.gymProgram.program.title} @MeetRun${event.gymProgram.gym.name}`,
            linkPath: `gyms/${event.gymId}/${event.programId}/${event.calenderCode}`,
          },
        })

        const returnData: PostEntryReturnType = {
          gymId: event.gymId,
          gymName: event.gymProgram.gym.name,
          programId: event.programId,
          programTitle: event.gymProgram.program.title,
          creatorEmail: event.gymProgram.program.creator.email,
          userId,
          userName: existingEntry.user.name!,
          calenderCode: event.calenderCode,
          startAtString: convertUTCtoJST(event.startAt!),
        }

        return createSuccessResponse(returnData)
      } else {
        // エントリーが存在しない場合 === 新規登録 ※NoticesのDBも更新する
        const newEntry = await prisma.entry.create({
          data: {
            eventId,
            userId,
            entryAt: new Date(),
          },
          include: {
            user: {
              select: {
                name: true,
              },
            },
          },
        })

        // Noticesの作成
        await prisma.notice.create({
          data: {
            userId,
            tag: 'ENTRY',
            title: NOTICE_TITLE.ENTRY,
            content: `${convertUTCtoJST(event.startAt!)} | ${event.gymProgram.program.title} @MeetRun${event.gymProgram.gym.name}`,
            linkPath: `gyms/${event.gymId}/${event.programId}/${event.calenderCode}`,
          },
        })

        const returnData: PostEntryReturnType = {
          gymId: event.gymId,
          gymName: event.gymProgram.gym.name,
          programId: event.programId,
          programTitle: event.gymProgram.program.title,
          creatorEmail: event.gymProgram.program.creator.email,
          userId,
          userName: newEntry.user.name!,
          calenderCode: event.calenderCode,
          startAtString: convertUTCtoJST(event.startAt!),
        }

        return createSuccessResponse(returnData)
      }
    }
  } catch (error) {
    console.error('[ERROR] createEvents >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

// エントリー削除処理
export const cancelEntry = async (entryId: number): Promise<ActionResponse<string>> => {
  try {
    // エントリーの存在チェック
    const entry = await prisma.entry.findUnique({
      where: { id: entryId },
    })
    if (!entry) {
      return createErrorResponse(RESPONSE_MESSAGE.ENTRY_NOT_FOUND, 404)
    }

    // エントリー削除
    await prisma.entry.update({
      where: { id: entryId },
      data: {
        entryStatus: 'CANCEL',
        canceledAt: new Date(),
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_CANCEL_SUCCESS, 200)
  } catch (error) {
    console.error('[ERROR] cancelEntry >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

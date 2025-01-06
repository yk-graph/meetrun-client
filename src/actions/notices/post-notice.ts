'use server'

import { NOTICE_TITLE, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse, NewChatMessageType } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const postNoticeEventChat = async ({
  senderId, // chatを送信しようとしているユーザー
  linkPath,
  content,
}: {
  senderId: string
  linkPath: string
  content: string
}): Promise<ActionResponse<Pick<NewChatMessageType, 'targetEmails'>>> => {
  try {
    // 1. 投稿者を除くイベントに紐づく参加者のユーザーIDを取得
    const target = await prisma.event.findMany({
      where: {
        entries: {
          some: {
            userId: {
              not: senderId,
            },
          },
        },
      },
      select: {
        entries: {
          select: {
            userId: true,
            user: {
              select: {
                email: true,
              },
            },
          },
        },
      },
    })

    const targetUsers = target.flatMap((event) => event.entries.map((entry) => entry.userId))
    const targetEmails = target.flatMap((event) => event.entries.map((entry) => entry.user.email))

    // 2. targetUsers に対してNoticeのレコードを作成
    await prisma.notice.createMany({
      data: targetUsers.map((userId) => ({
        userId,
        title: NOTICE_TITLE.CHAT,
        tag: 'CHAT',
        content,
        linkPath,
      })),
    })

    return createSuccessResponse({ targetEmails })
  } catch (error) {
    console.error('[ERROR] postNoticeEventChat >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

'use server'

import { EntryStatus } from '@prisma/client'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const updateEntryStatus = async (entryId: number, status: EntryStatus): Promise<ActionResponse<string>> => {
  try {
    await prisma.entry.update({
      where: {
        id: entryId,
      },
      data: {
        status,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateEntryStatus >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

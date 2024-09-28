import { GymEntryStatus } from '@prisma/client'
import { z } from 'zod'

export const AdminEntryGymSchema = z.object({
  status: z.enum([GymEntryStatus.PENDING, GymEntryStatus.APPROVED], { message: 'ステータスを選択してください' }),
  startDate: z
    .date()
    .optional()
    .refine(
      (date) => {
        if (date === undefined) {
          return true // 未入力を許容
        }
        const now = new Date()
        const twentyFourHoursLater = new Date(now.getTime() + 24 * 60 * 60 * 1000)
        return date > twentyFourHoursLater
      },
      {
        message: '24時間後以降の日付を選択してください',
      }
    ),
})

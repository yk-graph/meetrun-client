import * as z from 'zod'

import { baseProgramSchema } from './base-program'

export const SpotProgramSchema = (currentProgramIds: string[]) =>
  z
    .object({
      calenderCode: z.string().min(1, 'カレンダーコードを入力してください'),
      eventFee: z.string().min(1, 'イベント料金を入力してください'),
      startAt: z.object({
        date: z.date(), // Date型の値を受け取る
        hour: z.string().regex(/^([01]?[0-9]|2[0-3])$/),
        minute: z.string().regex(/^[0-5][0-9]$/),
      }),
      limitAt: z.object({
        date: z.date(), // Date型の値を受け取る
        hour: z.string().regex(/^([01]?[0-9]|2[0-3])$/),
        minute: z.string().regex(/^[0-5][0-9]$/),
      }),
    })
    .merge(baseProgramSchema(currentProgramIds))
    .refine(
      (data) => {
        // 入力されたdate と hour,minute を結合して Date型に変換したい -> setHours(HH, mm) を使ってDate型に変換する
        const startDateTime = new Date(data.startAt.date)
        startDateTime.setHours(Number(data.startAt.hour), Number(data.startAt.minute))

        const limitDateTime = new Date(data.limitAt.date)
        limitDateTime.setHours(Number(data.limitAt.hour), Number(data.limitAt.minute))

        // 開始日時が終了日時よりも前の場合はエラー
        return limitDateTime < startDateTime
      },
      {
        message: '終了日時は開始日時よりも後に設定してください',
        path: ['limitAt'],
      }
    )

export type SpotProgramSchemaType = z.infer<ReturnType<typeof SpotProgramSchema>>

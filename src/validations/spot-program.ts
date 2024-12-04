import * as z from 'zod'

import { baseProgramSchema } from './base-program'

export const SpotProgramSchema = z
  .object({
    ...baseProgramSchema.shape,
    startAt: z.object({
      date: z.date(),
      hour: z.string().regex(/^([01]?[0-9]|2[0-3])$/, '開始時刻を入力してください'),
      minute: z.string().regex(/^[0-5][0-9]$/, '開始分を入力してください'),
    }),
    limitAt: z.object({
      date: z.date(),
      hour: z.string().regex(/^([01]?[0-9]|2[0-3])$/, '終了時刻を入力してください'),
      minute: z.string().regex(/^[0-5][0-9]$/, '終了分を入力してください'),
    }),
  })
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
      message: '開始日時よりも前に設定してください',
      path: ['limitAt'],
    }
  )

export type SpotProgramSchemaType = z.infer<typeof SpotProgramSchema>

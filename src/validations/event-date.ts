import * as z from 'zod'

export const MAX_EVENT_FEE_LENGTH = 8

export const eventDateSchema = z.object({
  calenderCode: z.string().nullable().optional(),
  date: z.date(),
  hour: z.string(),
  minute: z.string(),
  limit: z.string(),
  eventFee: z
    .string()
    .min(1, '必須項目です')
    .max(MAX_EVENT_FEE_LENGTH, `${MAX_EVENT_FEE_LENGTH}文字以内で入力してください`),
})

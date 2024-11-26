import * as z from 'zod'

import { baseProgramSchema } from './base-program'

export const RegularProgramSchema = z.object({
  ...baseProgramSchema.shape, // Tips: 他のファイルで定義したzodのスキーマをそのまま使いたい場合はshapeを使う
  weekday: z.array(z.number().min(0, '1つ以上曜日を選択してください')).nonempty(),
  startAt: z.date().min(new Date(), '開始時間を選択してください'),
  endAt: z.date().min(new Date(), '終了時間を選択してください'),
})

export type RegularProgramSchemaType = z.infer<typeof RegularProgramSchema>

import * as z from 'zod'

import { baseProgramSchema } from './base-program'

export const RequestProgramSchema = z.object({
  ...baseProgramSchema.shape, // Tips: 他のファイルで定義したzodのスキーマをそのまま使いたい場合はshapeを使う
})

export type RequestProgramSchemaType = z.infer<typeof RequestProgramSchema>

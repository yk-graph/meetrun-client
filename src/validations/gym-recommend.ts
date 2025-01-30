import * as z from 'zod'

import { ImageFileSchema } from './image-file'

export const GymRecommendSchema = z.object({
  title: z.string().max(20, 'タイトルを20文字以内で入力してください').nullable().optional(),
  body: z.string().nullable().optional(),
  imageFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  imageUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  currentCaptureUrl: z.string().nullable().optional(), // 現在登録されている画像のURL *submit時にはデータは送らない
})

export type GymRecommendSchemaType = z.infer<typeof GymRecommendSchema>

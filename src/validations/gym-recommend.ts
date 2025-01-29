import * as z from 'zod'

import { ImageFileSchema } from './image-file'

export const GymRecommendSchema = z.object({
  body: z.string().max(200, '内容を200文字以内で入力してください'),
  captureFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  captureUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  currentCaptureUrl: z.string().nullable().optional(), // 現在登録されている画像のURL *submit時にはデータは送らない
})

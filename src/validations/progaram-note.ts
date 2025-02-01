import * as z from 'zod'

import { ImageFileSchema } from './image-file'

export const ProgramNoteSchema = z.object({
  title: z.string().min(1, '入力は必須です').max(20, 'タイトルを20文字以内で入力してください'),
  body: z.string().min(1, '入力は必須です'),
  imageFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  imageUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  currentImageUrl: z.string().nullable().optional(), // 現在登録されている画像のURL *submit時にはデータは送らない
})

export type ProgramNoteSchemaType = z.infer<typeof ProgramNoteSchema>

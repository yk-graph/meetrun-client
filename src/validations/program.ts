import * as z from 'zod'

import { ImageFileSchema } from './image-file'
import { programNoteSchema } from './progaram-note'
import { programCategorySchema } from './program-category'

export const GymSchema = z.object({
  id: z.string(),
  gymId: z.string(),
  creatorId: z.string(),
  title: z.string().min(1, 'プログラム名の入力は必須です'),
  description: z.string().min(1, 'プログラム説明の入力は必須です'),
  category: programCategorySchema,
  imageFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  imageUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  currentImageUrl: z.string().nullable().optional(), // 現在登録されている画像のURL *submit時にはデータは送らない
  fee: z.string().min(1, '金額の入力は必須です').max(10, '10文字以内で入力してください'),
  message: z.string().min(1, 'メッセージの入力は必須です'),
  info: z.string().min(1, 'プログラム情報の入力は必須です'),
  metaTitle: z.string().min(1, 'SEOのタイトルの入力は必須です').max(40, '40文字以内で入力してください'),
  metaDescription: z.string().min(1, 'SEOのディスクリプションの入力は必須です').max(80, '80文字以内で入力してください'),
  notes: z.array(programNoteSchema),
})

export type GymSchemaType = z.infer<typeof GymSchema>

import * as z from 'zod'

import { programImageFileSchema } from './program-image-file'
import { programNoteSchema } from './progaram-note'
import { programCategorySchema } from './program-category'

export const ProgramSchema = z.object({
  creatorId: z.string().min(1, '作成者を選択してください'),
  gymId: z.string().min(1, 'ジムを選択してください'),
  title: z.string().min(1, 'タイトルを入力してください').max(20, 'タイトルを20文字以内で入力してください'),
  description: z.string().min(1, '説明を入力してください').max(120, '説明を120文字以内で入力してください'),
  metaTitle: z.string().min(1, 'SEOのタイトルの入力は必須です').max(40, '40文字以内で入力してください'),
  metaDescription: z.string().min(1, 'SEOのディスクリプションの入力は必須です').max(80, '80文字以内で入力してください'),
  message: z.string().min(1, 'メッセージを入力してください').max(120, 'メッセージを120文字以内で入力してください'),
  imageFile: programImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  imageUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  category: programCategorySchema,
  isOfficial: z.boolean(),
  isSpecial: z.boolean(),
  programNotes: z.array(programNoteSchema),
})

export type ProgramSchemaType = z.infer<typeof ProgramSchema>

import * as z from 'zod'

import { programCategorySchema } from './program-category'
import { programTypeSchema } from './program-type'
import { programNoteSchema } from './progaram-note'

export const baseProgramSchema = z.object({
  creatorId: z.string().min(1, '作成者を選択してください'),
  gymId: z.string().min(1, 'ジムを選択してください'),
  type: programTypeSchema,
  category: programCategorySchema,
  title: z.string().min(1, 'タイトルを入力してください').max(20, 'タイトルを20文字以内で入力してください'),
  description: z.string().min(1, '説明を入力してください').max(120, '説明を120文字以内で入力してください'),
  // imageUrl: z.string().url({ message: '画像の選択をしてください' }),
  message: z.string().min(1, 'メッセージを入力してください').max(120, 'メッセージを120文字以内で入力してください'),
  programNotes: z.array(programNoteSchema),
  programFee: z.string().min(1, 'プログラム費用の入力してください'),
  isPublished: z.boolean(),
})

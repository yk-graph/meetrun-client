import * as z from 'zod'

import { programCategorySchema } from './program-category'
import { programTypeSchema } from './program-type'
import { programNoteSchema } from './progaram-note'

export const baseProgramSchema = z.object({
  creatorId: z.string().min(1, '作成者を選択してください'),
  gymId: z.string().min(1, 'ジムを選択してください'),
  type: programTypeSchema,
  category: programCategorySchema,
  id: z
    .string()
    .min(4, 'プログラムIDを4文字以上で入力してください')
    .max(30, 'プログラムIDを30文字以内で入力してください'),
  title: z.string().min(1, 'タイトルを入力してください').max(20, 'タイトルを20文字以内で入力してください'),
  description: z.string().min(1, '説明を入力してください').max(120, '説明を120文字以内で入力してください'),
  imageUrl: z.string().url({ message: '画像の選択をしてください' }),
  programFee: z.number().min(0, 'プログラム料金を入力してください'),
  isPublished: z.boolean(),
  programNote: z.array(programNoteSchema).min(1, '特記事項は1つ以上入力してください'),
})

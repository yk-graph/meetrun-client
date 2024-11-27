import * as z from 'zod'

import { programCategorySchema } from './program-category'
import { programTypeSchema } from './program-type'
import { programNoteSchema } from './progaram-note'

export const baseProgramSchema = (currentProgramIds: string[]) =>
  z.object({
    creatorId: z.string().min(1, '作成者を選択してください'),
    gymId: z.string().min(1, 'ジムを選択してください'),
    type: programTypeSchema,
    category: programCategorySchema,
    id: z
      .string()
      .min(4, 'プログラムIDを4文字以上で入力してください')
      .max(24, 'プログラムIDを30文字以内で入力してください')
      .refine((value) => !currentProgramIds.includes(value), {
        message: 'プログラムIDが重複しているため、別のIDを指定してください',
      }),
    title: z.string().min(1, 'タイトルを入力してください').max(20, 'タイトルを20文字以内で入力してください'),
    description: z.string().min(1, '説明を入力してください').max(120, '説明を120文字以内で入力してください'),
    // imageUrl: z.string().url({ message: '画像の選択をしてください' }),
    message: z.string().min(1, 'メッセージを入力してください').max(120, 'メッセージを120文字以内で入力してください'),
    programFee: z.string().min(1, 'プログラム料金を入力してください'),
    programNotes: z.array(programNoteSchema),
    isPublished: z.boolean(),
  })

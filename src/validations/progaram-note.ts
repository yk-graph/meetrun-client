import * as z from 'zod'

export const programNoteSchema = z.object({
  title: z.string().max(20, 'タイトルを20文字以内で入力してください').nullable().optional(),
  content: z.string().max(200, '内容を200文字以内で入力してください').nullable().optional(),
})

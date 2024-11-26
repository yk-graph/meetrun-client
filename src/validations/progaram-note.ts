import * as z from 'zod'

export const programNoteSchema = z.object({
  title: z.string().min(1, 'タイトルを入力してください').max(20, 'タイトルを20文字以内で入力してください'),
  content: z.string().min(1, '内容を入力してください').max(200, '内容を200文字以内で入力してください'),
})

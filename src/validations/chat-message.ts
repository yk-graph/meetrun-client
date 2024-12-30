import { z } from 'zod'

export const ChatMessageSchema = z.object({
  userId: z.string().min(1, 'ユーザーIDが不正です'),
  eventId: z.string().min(1, 'イベントIDが不正です'),
  content: z.string().min(1, 'メッセージを入力してください').max(100, 'メッセージは100文字以内で入力してください'),
})

export type ChatMessageSchemaType = z.infer<typeof ChatMessageSchema>

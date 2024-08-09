import * as z from 'zod'

export const ProfileSchema = z.object({
  profile: z.string().max(400, {
    message: '400文字以内で入力してください',
  }),
})

import * as z from 'zod'

const NameSchema = z.object({
  name: z
    .string()
    .min(1, { message: '名前の入力は必須です' })
    .max(20, { message: '名前は20文字以内で入力してください' }),
})

export default NameSchema

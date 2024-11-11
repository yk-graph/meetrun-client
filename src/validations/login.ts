import * as z from 'zod'

export const LoginSchema = z.object({
  email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
  password: z.string().min(1, { message: 'パスワードの入力は必須です' }),
})

export type LoginSchemaType = z.infer<typeof LoginSchema>

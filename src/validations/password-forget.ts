import * as z from 'zod'

export const PasswordForgetSchema = z.object({
  email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
})

export type PasswordForgetSchemaType = z.infer<typeof PasswordForgetSchema>

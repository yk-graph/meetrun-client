import * as z from 'zod'

export const RegisterSchema = z.object({
  email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
})

export type RegisterSchemaType = z.infer<typeof RegisterSchema>

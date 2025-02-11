import * as z from 'zod'

export const PasswordResetSchema = z
  .object({
    password: z.string().min(8, { message: 'パスワードは8文字以上で入力してください' }),
    confirmPassword: z.string().min(8, { message: 'パスワードは8文字以上で入力してください' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'パスワードが一致しません',
  })

export type PasswordResetSchemaType = z.infer<typeof PasswordResetSchema>

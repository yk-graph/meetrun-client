import * as z from 'zod'

const RegisterSchema = z.object({
  name: z
    .string()
    .min(1, { message: '名前の入力は必須です' })
    .max(20, { message: '名前は20文字以内で入力してください' }),
  email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
  password: z.string().min(1, { message: 'パスワードの入力は必須です' }),
})

export default RegisterSchema

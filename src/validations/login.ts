import * as z from 'zod'

const LoginSchema = z.object({
  email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
  password: z.string().min(1, { message: 'パスワードの入力は必須です' }),
})

export default LoginSchema

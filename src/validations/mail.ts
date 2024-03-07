import * as z from 'zod'

const MailSchema = z.object({
  email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
})

export default MailSchema

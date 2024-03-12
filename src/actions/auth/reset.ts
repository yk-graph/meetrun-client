'use server'

import bcrypt from 'bcryptjs'
import * as z from 'zod'

import { db } from '@/lib/db'
import { getPasswordResetTokenByToken } from '@/services/token'
import { getUserByEmail } from '@/services/user'
import { PasswordResetSchema } from '@/validations'

const reset = async (values: z.infer<typeof PasswordResetSchema>, token?: string) => {
  // middlewareでtokenが存在しない場合はエラーを返しているが、ここでもtokenが存在しない場合はエラーを返す
  if (!token) {
    return { error: 'トークンが無効です' }
  }

  const validatedFields = PasswordResetSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { password, confirmPassword } = validatedFields.data

  if (password !== confirmPassword) {
    return { error: 'パスワードが一致しません' }
  }

  // 取得したtokenの値が存在するか確認
  const existingToken = await getPasswordResetTokenByToken(token)

  if (!existingToken) {
    return { error: 'トークンが無効です' }
  }

  // 有効期限内のtokenか確認
  const hasExpired = new Date(existingToken.expires) < new Date()

  if (hasExpired) {
    return { error: 'トークンが有効期限が過ぎています' }
  }

  // tokenのemailを使ってユーザーを取得して存在しているか確認
  const existingUser = await getUserByEmail(existingToken.email)

  if (!existingUser) {
    return { error: 'Email does not exist!' }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await db.user.update({
    where: { id: existingUser.id },
    data: { password: hashedPassword },
  })

  await db.passwordResetToken.delete({
    where: { id: existingToken.id },
  })

  return { success: 'パスワードをリセットしました！' }
}

export default reset

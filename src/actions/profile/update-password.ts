'use server'

import bcrypt from 'bcryptjs'
import * as z from 'zod'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { getUserById } from '@/services/user'
import { PasswordUpdateSchema } from '@/validations'

const updatePassword = async (values: z.infer<typeof PasswordUpdateSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = PasswordUpdateSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { currentPassword, password, confirmPassword } = validatedFields.data

  if (password !== confirmPassword) {
    return { error: 'パスワードが一致しません' }
  } else if (currentPassword === password) {
    return { error: '現在のパスワードと同じです' }
  }

  const user = await getUserById(session.user.id)
  if (!user) {
    return { error: 'ユーザーが存在しません' }
  }

  // 現在のパスワードと一致するか
  const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password)
  if (!isCurrentPasswordValid) {
    return { error: '現在のパスワードが間違っています' }
  }

  // 入力されたパスワードのハッシュ化
  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    await db.user.update({
      where: { id: session.user.id },
      data: {
        password: hashedPassword,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updatePassword

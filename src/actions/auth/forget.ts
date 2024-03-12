'use server'

import * as z from 'zod'

import { getUserByEmail } from '@/services/user'
import { generatePasswordResetToken } from '@/utils'
import { MailSchema } from '@/validations'
import { SendPasswordForget } from '@/actions/mail'

const forget = async (values: z.infer<typeof MailSchema>) => {
  const validatedFields = MailSchema.safeParse(values)

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { email } = validatedFields.data

  // 入力されたメールアドレスが存在するかどうかを確認する
  const existingUser = await getUserByEmail(email)

  if (!existingUser) {
    return { error: 'メールアドレスが見つかりません' }
  }

  // パスワードリセットトークンを生成する
  const passwordResetToken = await generatePasswordResetToken(email)

  // パスワードリセットトークンをメールで送信する
  try {
    await SendPasswordForget({
      email: passwordResetToken.email,
      token: passwordResetToken.token,
    })

    return { success: 'パスワードリセット用のリンクを送信しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default forget

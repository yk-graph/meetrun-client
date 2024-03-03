'use server'

import * as z from 'zod'
import { AuthError } from 'next-auth'

import { LoginSchema } from '@/validations'
import { signIn } from '@/lib/auth'

const login = async (values: z.infer<typeof LoginSchema>) => {
  const validatedFields = LoginSchema.safeParse(values)

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { email, password } = validatedFields.data

  try {
    // [Tips] NextAuthで定義した通常のメールアドレスとパスワードでSignInする際は第一引数にcredentialsを指定する
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    return { success: 'ログインしました！' }
  } catch (error) {
    // [Tips] instanceof を使って、発生したエラーの種類を識別する -> NextAuth で発生したエラーの場合は、AuthError という型でエラーが返ってくる
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'メールアドレスかパスワードが間違っています' }
        default:
          return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
      }
    }

    throw error
  }
}

export default login

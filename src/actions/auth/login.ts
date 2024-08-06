'use server'

import { AuthError } from 'next-auth'
import * as z from 'zod'

import { signIn } from '@/lib/auth'
import { AuthActionsReturnType } from '@/types'
import { LoginSchema } from '@/validations'

const login = async (values: z.infer<typeof LoginSchema>): Promise<AuthActionsReturnType> => {
  const validatedFields = LoginSchema.safeParse(values)

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { email, password } = validatedFields.data

  try {
    // [Tips] NextAuthで定義した通常のメールアドレスとパスワードでSignInする際は第一引数にcredentialsを指定する
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    return {
      success: true,
      message: 'ログインしました！',
    }
  } catch (error) {
    // [Tips] instanceof を使って、発生したエラーの種類を識別する -> NextAuth で発生したエラーの場合は、AuthError という型でエラーが返ってくる
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return {
            success: false,
            message: 'メールアドレスかパスワードが間違っています',
          }
        default:
          return {
            success: false,
            message: 'エラーが発生しました。時間をおいて再度お試しください',
          }
      }
    }

    throw error
  }
}

export default login

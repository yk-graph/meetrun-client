'use server'

import { AuthError } from 'next-auth'

import { signIn } from '@/lib/auth'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { LoginSchema, LoginSchemaType } from '@/validations'

export const login = async (values: LoginSchemaType): Promise<ActionResponse<string>> => {
  const validatedFields = LoginSchema.safeParse(values)

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFields.success) {
    return createErrorResponse('入力内容が正しくありません', 400)
  }

  const { email, password } = validatedFields.data

  try {
    // Tips: NextAuthで定義した通常のメールアドレスとパスワードでSignInする際は第一引数にcredentialsを指定する
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    return createSuccessResponse('ログインに成功しました', 200)
  } catch (error) {
    // Tips: instanceof を使って、発生したエラーの種類を識別する -> NextAuth で発生したエラーの場合は、AuthError という型でエラーが返ってくる
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return createErrorResponse('メールアドレスかパスワードが間違っています', 401)
      }
    }

    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

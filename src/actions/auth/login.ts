'use server'

import { AuthError } from 'next-auth'

import { signIn } from '@/lib/auth'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { LoginSchema, LoginSchemaType } from '@/validations'
import { RESPONSE_MESSAGE } from '@/constants'

export const login = async (values: LoginSchemaType): Promise<ActionResponse<string>> => {
  const validatedFields = LoginSchema.safeParse(values)

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFields.success) {
    return createErrorResponse(RESPONSE_MESSAGE.BAD_REQUEST, 400)
  }

  const { email, password } = validatedFields.data

  try {
    // Tips: NextAuthで定義した通常のメールアドレスとパスワードでSignInする際は第一引数にcredentialsを指定する
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    return createSuccessResponse(RESPONSE_MESSAGE.LOGIN_SUCCESS, 200)
  } catch (error) {
    // Tips: instanceof を使って、発生したエラーの種類を識別する -> NextAuth で発生したエラーの場合は、AuthError という型でエラーが返ってくる
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return createErrorResponse(RESPONSE_MESSAGE.LOGIN_FAILED, 401)
      }
    }

    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

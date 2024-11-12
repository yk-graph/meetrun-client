/*
  新規会員登録時のAPI
  - メールアドレスを受け取り、そのメールアドレスがすでに登録されているかどうかを確認する
  - すでに登録されている場合は、エラーメッセージを返す
  - 未登録の場合は、ユーザーを登録し、アクティベートトークンを生成してメール送信する
*/

import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'

import { getUserByEmail } from '@/actions/users'
import { API_MESSAGES } from '@/constants'
import { prisma } from '@/lib/prisma'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'

type RequestBodyType = {
  email: string
}

export async function POST(req: Request) {
  try {
    const { email } = (await req.json()) as RequestBodyType

    const existingUser = await getUserByEmail(email)

    // すでに登録されているユーザーが存在する場合
    if (existingUser) {
      return NextResponse.json(createErrorResponse(API_MESSAGES.USER_EXISTS, 409))
    }

    // ユーザーの登録
    const createdUser = await prisma.user.create({
      data: {
        id: generateNanoId(10),
        email,
      },
    })

    // ActivateTokenテーブルのtokenを作成 -> payloadにemailの文字列を入れてJWTのtokenを作成
    const payload = { email }
    const token = jwt.sign(payload, process.env.JWT_SECRET as string)

    // アクティベートトークンの生成
    const createdActivateToken = await prisma.activateToken.create({
      data: {
        userId: createdUser.id,
        token,
        expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24時間有効
      },
    })

    // ユーザーとActivateTokenの作成が完了したらメールを送信
    // ToDo: sendMail({ email, token })

    return NextResponse.json(createSuccessResponse(API_MESSAGES.REGISTRATION_SUCCESS, 201))
  } catch (error) {
    console.log('[ERROR] POST auth/register >>> ', error)
    return NextResponse.json(createErrorResponse(API_MESSAGES.REGISTRATION_FAILED, 500))
  }
}

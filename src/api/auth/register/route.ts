/*
  新規会員登録時のAPI
  - メールアドレスを受け取り、そのメールアドレスがすでに登録されているかどうかを確認する
  - すでに登録されている場合は、エラーメッセージを返す
  - 未登録の場合は、ユーザーを登録し、アクティベートトークンを生成してメール送信する
*/

import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

import { getUserByEmail } from '@/actions/users'
import { prisma } from '@/lib/prisma'
import { generateNanoId } from '@/utils'

type RequestBodyType = {
  email: string
}

export async function POST(req: Request) {
  try {
    const { email } = (await req.json()) as RequestBodyType

    const existingUser = await getUserByEmail(email)

    // すでに登録されているユーザーが存在する場合
    if (existingUser) {
      return new NextResponse('既に登録されているユーザーが存在します', { status: 409 })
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

    if (!createdUser || !createdActivateToken) {
      return new NextResponse('ユーザーの登録に失敗しました', { status: 500 })
    }

    // ユーザーとActivateTokenの作成が完了したらメールを送信
    // ToDo: sendMail({ email, token })

    return new NextResponse('登録されたメールアドレスにメールを送信しましたのでご確認ください', { status: 201 })
  } catch (error) {
    console.log('[ERROR] POST auth/register >>> ', error)
    return new NextResponse('ユーザーの登録に失敗しました', { status: 500 })
  }
}

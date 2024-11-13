import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'

import { createErrorResponse, createSuccessResponse } from '@/utils'
import { prisma } from '@/lib/prisma'
import { API_MESSAGES } from '@/constants'
import { ActivateSchemaType } from '@/validations'

export async function PUT(req: Request, { params }: { params: { userId: string } }) {
  try {
    const { userId } = params

    if (!userId) {
      return NextResponse.json(createErrorResponse(API_MESSAGES.USER_ID_NOT_FOUND, 400))
    }

    const { email, name, password, confirmPassword, gender, age, job } = (await req.json()) as ActivateSchemaType

    if (password !== confirmPassword) {
      return NextResponse.json(createErrorResponse(API_MESSAGES.PASSWORD_CONFIRM_FAILED, 400))
    }

    // Tips: パスワードのハッシュ化
    const hashedPassword = await hash(password, 10)

    await prisma.user.update({
      where: { id: userId },
      data: {
        email,
        name,
        password: hashedPassword,
        gender,
        age,
        job,
      },
    })

    return NextResponse.json(createSuccessResponse(API_MESSAGES.USER_UPDATE_SUCCESS, 201))
  } catch (error) {
    console.log('[ERROR] PUT user/[userId]/route.ts >>> ', error)
    return NextResponse.json(createErrorResponse(API_MESSAGES.USER_UPDATE_FAILED, 500))
  }
}

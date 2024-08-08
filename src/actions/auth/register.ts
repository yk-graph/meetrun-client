'use server'

import bcrypt from 'bcryptjs'
import * as z from 'zod'

import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { generateNanoId, utcToJst } from '@/utils'
import { RegisterSchema } from '@/validations'

const register = async (values: z.infer<typeof RegisterSchema>): Promise<ActionsReturnType> => {
  const validatedFields = RegisterSchema.safeParse(values) // [Tips] valuesがRegisterSchemaに適合しているかをチェックする

  // [Tips] 入力された値が正しいかを success メソッドで判定し、正しくない場合はエラーメッセージを返す
  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { name, email, password } = validatedFields.data

  // [Tips] パスワードのハッシュ化
  const hashedPassword = await bcrypt.hash(password, 10)

  // 既に登録されているユーザーがいる場合はエラーメッセージを返す
  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    return {
      success: false,
      message: '既に登録されているユーザーです',
    }
  }

  // ユーザー登録処理
  await prisma.user.create({
    data: {
      id: generateNanoId(),
      name,
      email,
      coverImage: 'image-0.jpg',
      password: hashedPassword,
      createdAt: utcToJst(new Date()),
      updatedAt: utcToJst(new Date()),
    },
  })

  return {
    success: true,
    message: '会員登録しました！',
  }
}

export default register

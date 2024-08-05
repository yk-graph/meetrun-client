'use server'

import * as z from 'zod'
import bcrypt from 'bcrypt'

import { prisma } from '@/lib/prisma'
import { RegisterSchema } from '@/validations'
import { generateNanoId, utcToJst } from '@/utils'

const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedFields = RegisterSchema.safeParse(values) // [Tips] valuesがRegisterSchemaに適合しているかをチェックする

  // [Tips] 入力された値が正しいかを success メソッドで判定し、正しくない場合はエラーメッセージを返す
  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { name, email, password } = validatedFields.data

  // [Tips] パスワードのハッシュ化
  const hashedPassword = await bcrypt.hash(password, 10)

  // 既に登録されているユーザーがいる場合はエラーメッセージを返す
  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    return { error: '既に登録されているユーザーです' }
  }

  // ユーザー登録処理
  await prisma.user.create({
    data: {
      id: generateNanoId(),
      name,
      email,
      password: hashedPassword,
      createdAt: utcToJst(new Date()),
      updatedAt: utcToJst(new Date()),
    },
  })

  return { success: '会員登録しました！' }
}

export default register

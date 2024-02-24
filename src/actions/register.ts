'use server'

import * as z from 'zod'
import bcrypt from 'bcryptjs'

import { db } from '@/lib/db'
import { RegisterSchema } from '@/validations'
import { gerenateNanoId } from '@/utils'

export const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedFileds = RegisterSchema.safeParse(values) // [Tips] valuesがRegisterSchemaに適合しているかをチェックする

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFileds.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { name, email, password } = validatedFileds.data

  // [Tips] パスワードのハッシュ化
  const hashedPassword = await bcrypt.hash(password, 10)

  // 既に登録されているユーザーがいる場合はエラーメッセージを返す
  const existingUser = await db.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    return { error: '既に登録されているユーザーです' }
  }

  // ユーザー登録処理
  await db.user.create({
    data: {
      id: gerenateNanoId(),
      name,
      email,
      password: hashedPassword,
    },
  })

  return { success: '登録に成功しました' }
}

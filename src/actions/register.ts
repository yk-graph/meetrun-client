'use server'

import * as z from 'zod'
import bcrypt from 'bcryptjs'

import { db } from '@/lib/db'
import { RegisterSchema } from '@/validations'
import { gerenateNanoId } from '@/utils'

const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedFields = RegisterSchema.safeParse(values) // [Tips] valuesがRegisterSchemaに適合しているかをチェックする

  // サーバーサイド側でエラーを検知してメッセージを返す処理
  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { name, email, password } = validatedFields.data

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

  return { success: '会員登録しました！' }
}

export default register

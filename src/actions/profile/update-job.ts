'use server'

import * as z from 'zod'

import { Job } from '@/enums'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { JobSchema } from '@/validations'

export const updateJob = async (values: z.infer<typeof JobSchema>): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const validatedFields = JobSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const jobs = validatedFields.data.jobs.map((job) => ({
    userId: session.user.id,
    jobId: Job[job as keyof typeof Job], // [Tips] Enumのkeyを指定してvalueを取得する方法 | keyof typeof とすることでkeyの値の型をEnumから定義する方法
  }))

  // [Tips] userIdが一致するレコードを一度削除してから新しいレコードを作成したいケース -> deleteMany -> createMany の順番で処理を行う
  try {
    await prisma.job.deleteMany({
      where: {
        userId: session.user.id,
      },
    })

    await prisma.job.createMany({
      data: jobs,
    })

    return {
      success: true,
      message: '更新しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}

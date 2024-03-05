/*
  [Tips] 複合主キーを持つテーブルの値に対して、一致するレコードに対して処理をしたいケース
         具体：Jobsテーブルは [userId] [jobId] の複合主キーを持つテーブル -> userIdとjobIdの組み合わせで一意のレコードを特定したい
         記述：where と key_key の組み合わせで一意のレコードを特定する
              具体：where: { userId_jobId: { userId: job.userId, jobId: job.jobsId } }
  [Tips] 条件に一致するレコードが存在していれば更新、していなければ作成したいケース
         具体：Jobsテーブルの [userId] [jobId] に一致しているレコードが存在していれば更新、していなければ作成する
         記述：upsertを使う
              具体：db.job.upsert({ where: { userId_jobId: { userId: job.userId, jobId: job.jobsId } }, ... })
         参考：https://qiita.com/koffee0522/items/92be1826f1a150bfe62e
         　　　https://www.prisma.io/docs/orm/prisma-client/queries/crud#update-or-create-records
  [Tips] 条件に一致するレコードが存在していれば更新、していなければ作成を複数レコードに対して行いたいケース
         具体：$transaction API で同一トランザクションで実行
         参考：https://qiita.com/dosukoi_man/items/ca3d7202a8762169edd0
*/

'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { JobSchema } from '@/validations'

const updateJobs = async (values: z.infer<typeof JobSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = JobSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  // CheckBoxのUIを採用した影響でvalueに入る値がstringになるため、number型に変換する
  const jobs = validatedFields.data.jobs.map((job) => ({
    userId: session.user.id,
    jobId: Number(job),
  }))

  // [Tips] userIdが一致するレコードを一度削除してから新しいレコードを作成したいケース -> deleteMany -> createMany の順番で処理を行う
  try {
    await db.job.deleteMany({
      where: { userId: session.user.id },
    })

    await db.job.createMany({
      data: jobs,
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateJobs

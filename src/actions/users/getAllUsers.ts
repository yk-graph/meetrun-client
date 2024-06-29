'use server'

import { FETCH_USER_LIMIT } from '@/constants'
import { db } from '@/lib/db'
import { SafeUser } from '@/types'
import { PrismaClientInitializationError, PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

interface Params {
  params: {
    gender?: number[]
    age?: number[]
    job?: number[]
    prefecture?: number[]
    city?: number[]
    keyword?: string
    page?: number
  }
}

const getAllUsers = async ({ params }: Params): Promise<{ userCount: number; users: SafeUser[] }> => {
  const { gender, age, job, prefecture, city, keyword, page } = params

  const skip = page ? (page - 1) * 40 : undefined // 40件ごとにページネーションする

  const query = {
    where: {
      AND: [
        // ANDにすることで全ての条件を満たすユーザーを取得する
        {
          gender: !!gender?.length ? { in: gender } : undefined, // パラメータの値がある場合のみ検索条件に追加し、ない場合はundefinedにすることで条件を追加しない
        },
        {
          age: !!age?.length ? { in: age } : undefined,
        },
        {
          jobs: !!job?.length ? { some: { jobId: { in: job } } } : undefined, // someにすることでいずれかの条件を満たすユーザーを取得する
        },
        {
          activeAreas: !!prefecture?.length ? { some: { prefectureId: { in: prefecture } } } : undefined,
        },
        {
          activeAreas: !!city?.length ? { some: { cityId: { in: city } } } : undefined,
        },
        {
          OR: [
            // ORにすることでいずれかの条件を満たすユーザーを取得する
            {
              name: { contains: keyword },
            },
            {
              profile: { contains: keyword },
            },
          ],
        },
      ],
    },
  }

  try {
    const userCount = await db.user.count({ ...query })

    const users = await db.user.findMany({
      ...query,
      take: FETCH_USER_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
      include: {
        activeAreas: true,
        jobs: true,
      },
    })

    // [Tips] オブジェクトの中身から一部を取り除く方法 -> delete user.password という方法もあるが、typescript だと 'delete' 演算子のオペランドはオプションである必要があります。というエラーが出るので、以下のように書く
    const safeUsers = users.map((user) => {
      const { password, ...safeUser } = user
      return safeUser
    })

    return {
      userCount,
      users: safeUsers as SafeUser[],
    }
  } catch (error: unknown) {
    let errorMessages

    if (error instanceof PrismaClientInitializationError) {
      errorMessages = 'データベースへの接続に失敗しました'
    }

    if (error instanceof PrismaClientKnownRequestError) {
      errorMessages = `何かしらのエラーが発生しました \n エラーコード : ${error.code}`
    }

    throw new Error(errorMessages)
  }
}

export default getAllUsers

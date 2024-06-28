import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { SafeUser } from '@/types'
import { PrismaClientInitializationError, PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

export const getUserByEmail = async (email: string) => {
  try {
    const user = await db.user.findUnique({ where: { email } })

    return user
  } catch {
    return null
  }
}

export const getUserById = async (id: string) => {
  try {
    const user = await db.user.findUnique({
      where: { id },
      include: { jobs: true, activeAreas: true },
    })

    return user
  } catch {
    return null
  }
}

export const getSafeUserById = async (id: string) => {
  try {
    const user = await db.user.findUnique({
      where: { id },
      include: { jobs: true, activeAreas: true },
    })

    if (!user) {
      return null
    }

    // [Tips] オブジェクトの中身から一部を取り除く方法 -> delete user.password という方法もあるが、typescript だと 'delete' 演算子のオペランドはオプションである必要があります。というエラーが出るので、以下のように書く
    const { password, ...safeUser } = user

    return safeUser as SafeUser
  } catch {
    return null
  }
}

export const getAuthUser = async (): Promise<SafeUser | null> => {
  const session = await auth()
  const user = session && (await getUserById(session.user.id))

  if (!user) {
    return null
  }

  // [Tips] オブジェクトの中身から一部を取り除く方法 -> delete user.password という方法もあるが、typescript だと 'delete' 演算子のオペランドはオプションである必要があります。というエラーが出るので、以下のように書く
  const { password, ...safeUser } = user

  return safeUser as SafeUser
}

export const getAllUsers = async (): Promise<SafeUser[] | null> => {
  try {
    const users = await db.user.findMany()

    // [Tips] オブジェクトの中身から一部を取り除く方法 -> delete user.password という方法もあるが、typescript だと 'delete' 演算子のオペランドはオプションである必要があります。というエラーが出るので、以下のように書く
    const safeUsers = users.map((user) => {
      const { password, ...safeUser } = user
      return safeUser
    })

    return safeUsers as SafeUser[]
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

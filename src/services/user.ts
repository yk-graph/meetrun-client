import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { SafeUser } from '@/types/safe-user'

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

/* [Tips] NextAuth5を使って認証機能を実装するときの設定ファイル */

import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'

import authConfig from '@/lib/auth.config'
import { db } from '@/lib/db'
import { getUserById } from '@/services/user'
import type { UserRole } from '@prisma/client'

export const {
  handlers: { GET, POST },
  auth, // 従来の getServerSession、getSession、withAuth、getToken、useSession を auth に置き換えられる
  signIn, // 従来の signIn を使ってサインインする
  signOut, // 従来の signOut を使ってサインアウトする
} = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: 'jwt' },
  callbacks: {
    async session({ token, session }) {
      // tokenの中身 ->　jwtでreturnしたtokenの情報がそのままtokenに入る
      // sessionの中身 ->　オブジェクトが返される(userオブジェクトの中に name, email, image というプロパティ + expiresのプロパティが含まる)

      if (token.sub && session.user) {
        session.user.id = token.sub
      }

      if (token.role && session.user) {
        session.user.role = token.role as UserRole
      }

      // ここでreturnされたsessionの値が auth() で取得できる
      return session
    },
    async jwt({ token }) {
      // tokenの中身 ->　sub(id), name, email, iat, exp, jti のプロパティが含まるオブジェクトがtokenに含まれている
      if (!token.sub) return token

      const existingUser = await getUserById(token.sub)

      if (!existingUser) return token

      token.name = existingUser.name
      token.email = existingUser.email
      token.role = existingUser.role

      // ここでreturnされたtokenの値が上述してる session の token へ渡る
      return token
    },
  },
  ...authConfig,
})

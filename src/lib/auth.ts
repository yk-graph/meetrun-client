import { PrismaAdapter } from '@auth/prisma-adapter'
import { UserRole } from '@prisma/client'
import bcrypt from 'bcryptjs'
import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'

import { getUserByEmail, getUserById } from '@/actions'
import { prisma } from '@/lib/prisma'
import { LoginSchema } from '@/validations'

export const {
  handlers: { GET, POST },
  auth, // 従来の getServerSession、getSession、withAuth、getToken、useSession を auth に置き換えられる
  signIn, // 従来の signIn を使ってサインインする
  signOut, // 従来の signOut を使ってサインアウトする
} = NextAuth({
  adapter: PrismaAdapter(prisma),

  trustHost: true, // Error: build時に発生する UntrustedHost: Host must be trusted の解決策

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

      const existingUser = await getUserById(token.sub).then((res) => res.data)

      if (!existingUser) return token

      token.name = existingUser.name
      token.email = existingUser.email
      token.role = existingUser.role

      // ここでreturnされたtokenの値が上述してる session の token へ渡る
      return token
    },
  },

  providers: [
    Credentials({
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials)

        if (validatedFields.success) {
          const { email, password } = validatedFields.data

          const user = await getUserByEmail(email).then((res) => res.data)
          // ユーザーが存在しない、パスワードが存在しない、またはユーザーが認証されていない場合は、null を返す
          if (!user || !user.password || !user.isVerified) return null

          const isMatchPassword = await bcrypt.compare(password, user.password)

          if (isMatchPassword) {
            // Tips: オブジェクトの中身から一部を取り除く方法 -> delete user.password という方法もあるが、typescript だと 'delete' 演算子のオペランドはオプションである必要があります。というエラーが出るので、以下のように書く
            const { password, ...userWithoutPassword } = user

            return userWithoutPassword
          }
        }

        return null
      },
    }),
  ],

  session: { strategy: 'jwt' },
})

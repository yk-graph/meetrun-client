/* [Tips] NextAuth5を使って認証機能を実装するときの設定ファイル */

import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'

import { db } from '@/lib/db'
import authConfig from './auth.config'

export const {
  handlers: { GET, POST },
  auth, // 従来の getServerSession、getSession、withAuth、getToken、useSession を auth に置き換えられる
  signIn, // 従来の signIn を使ってサインインする
  signOut, // 従来の signOut を使ってサインアウトする
} = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: 'jwt' },
  ...authConfig,
})

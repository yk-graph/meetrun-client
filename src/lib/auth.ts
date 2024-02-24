/*
  [Tips] NextAuth5を使って認証機能を実装するときの設定ファイル
*/

import NextAuth from 'next-auth'
import GitHub from 'next-auth/providers/github'

export const {
  handlers: { GET, POST },
  auth,
} = NextAuth({
  providers: [GitHub],
})

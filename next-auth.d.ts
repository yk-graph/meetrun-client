/*
  [Tips] NextAuthで使用するSessionの型を拡張する
  　　　　→ Userテーブルに格納されている UserRole の値をログイン時にSession情報の中に追加したい
*/

import { UserRole } from '@prisma/client'
import NextAuth, { type DefaultSession } from 'next-auth'

export type ExtendedUser = DefaultSession['user'] & {
  role: UserRole
}

declare module 'next-auth' {
  interface Session {
    user: ExtendedUser
  }
}

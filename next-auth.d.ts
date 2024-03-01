/*
  [Tips] NextAuthで使用するSessionの型を拡張する
  　　　　→ Userテーブルに格納されている UserRole の値をログイン時にSession情報の中に追加したい
  　　　　→ デフォルトではidの値は string | undefined になっているため、一意な値であるidはundefinedを許容しないように型を拡張したい
  　　　　→ デフォルトではemailの値は string | undefined になっているため、一意な値であるemailはundefinedを許容しないように型を拡張したい
*/

import { UserRole } from '@prisma/client'
import NextAuth, { type DefaultSession } from 'next-auth'

export type ExtendedUser = DefaultSession['user'] & {
  id: string // undefinedを許容しない
  email: string // undefinedを許容しない
  role: UserRole
}

declare module 'next-auth' {
  interface Session {
    user: ExtendedUser
  }
}

/* 
  [Tips] NextAuth.jsは2つのセッション戦略をサポートしています。アダプタを使用している場合、セッションデータをデータベースに保存することができます　※データベースとそのアダプタがEdgeのランタイム/インフラストラクチャと互換性がない限り、データベースセッション戦略を使うことはできません
　　　　　ほとんどのアダプタは、Edgeランタイムと互換性のないORM/ライブラリに依存しています -> このフィアルに記述する設定のようにJWTセッション戦略を使用することでこの問題を回避できます
  　　　　https://authjs.dev/guides/upgrade-to-v5#edge-compatibility
*/

import type { NextAuthConfig } from 'next-auth'
import bcrypt from 'bcryptjs'
import Credentials from 'next-auth/providers/credentials'

import { getUserByEmail } from '@/services/user'
import { LoginSchema } from '@/validations'

export default {
  providers: [
    Credentials({
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials)

        if (validatedFields.success) {
          const { email, password } = validatedFields.data

          const user = await getUserByEmail(email)
          if (!user || !user.password) return null

          const isMatchPassword = await bcrypt.compare(password, user.password)

          if (isMatchPassword) return user
        }

        return null
      },
    }),
  ],
} satisfies NextAuthConfig

/*
  [Tips] NextAuthで使用するSessionの型を拡張する方法
      - d.ts 拡張子を持つファイルは「宣言ファイル」と呼ばれ既存の JavaScript コードや外部ライブラリの型情報を提供する（既存のモジュールやライブラリの型定義を拡張するのに使用される）
      
      - declare global { } -> グローバルスコープに新しい型定義を追加する方法
        - declare global { } とすることで、グローバルスコープに新しい型定義を追加することができる
      
      - declare module { } ->  特定のモジュール（この場合は 'next-auth'）の型定義を拡張する方法
        - 特定のモジュールの型定義を拡張する場合に使用され、モジュールの既存の型定義とマージされる
        - 特定のモジュールにのみ影響を与えるため、他のライブラリとの衝突リスクが低くなる
*/

/*
  やりたいこと
    - Userテーブルに格納されている UserRole の値をログイン時にSession情報の中に追加したい
    - デフォルトではidの値は string | undefined になっているため、一意な値であるidはundefinedを許容しないように型を拡張したい
    - デフォルトではemailの値は string | undefined になっているため、一意な値であるemailはundefinedを許容しないように型を拡張したい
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

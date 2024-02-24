// [Tips] Middlewareを使ってリクエスト前に処理を挟みたい時の設定ファイル

import NextAuth from 'next-auth'

import authConfig from '@/lib/auth.config'

const { auth } = NextAuth(authConfig)

const authRoutes = ['/login', '/register', '/forgot-password', '/reset-password']

export default auth((req) => {
  const { nextUrl } = req // [Tips] リクエストの情報を取得するために、req を使ってリクエスト情報を取得する -> href, origin, pathname, searchParams などのプロパティを使ってリクエスト情報を取得することができる
  const isLoggedIn = !!req.auth // [Tips] ユーザーがログインしているかどうかを確認するために、req.auth を使って認証情報を取得する
  const isAuthRoute = authRoutes.includes(nextUrl.pathname)

  if (isAuthRoute) {
    if (isLoggedIn) {
      console.log('isLoggedIn!!!!!!!!!!!!!!!', nextUrl)

      // return Response.redirect(new URL(nextUrl))
    }
  }
})

// [Tips] matcherを使ってパスを指定することで、特定のパスにアクセスしたら上記のauthミドルウェアを実行することができる
export const config = {
  // ., _nextで終わる文字列を除く任意の文字列 or / で始まる文字列 にマッチする指定
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/'],
}

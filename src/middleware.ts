import { NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

const accountRoutes = '/account' // アカウントに関連するルートのプレフィックス
const adminRoutes = '/admin' // アドミンに関連するルートのプレフィックス
const invalidRoutes = ['/programs/new', '/programs/edit'] // 無効なルートのリスト

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth
  const isAdmin = req.auth?.user.role === 'ADMIN'

  const isAccountRoute = nextUrl.pathname.startsWith(accountRoutes)
  const isAdminRoute = nextUrl.pathname.startsWith(adminRoutes)

  // ログインしていない場合で、アカウントルートもしくはマイプログラムルートにアクセスした場合の制御
  if (!isLoggedIn && isAccountRoute) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  // Admin権限を持っていないユーザーがAdminルートにアクセスした場合の制御
  if (!isAdmin && isAdminRoute) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  // ログインしていない場合で、制限がかかっているルートにアクセスした場合の制御
  if (!isLoggedIn && invalidRoutes.includes(nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/', req.url))
  }
})

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}

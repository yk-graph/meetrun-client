import { NextResponse, NextRequest } from 'next/server'

import { auth } from '@/lib/auth'

const accountRoutes = '/account' // アカウントに関連するルートのプレフィックス
const myProgramsRoutes = '/my-programs' // マイプログラムに関連するルートのプレフィックス
const adminRoutes = '/admin' // アドミンに関連するルートのプレフィックス
const apiAuthPrefix = '/api/auth' // 	API認証に使用されるルートのプレフィックス
const invalidRoutes = ['/programs/new', '/programs/edit'] // 無効なルートのリスト

export async function middleware(request: NextRequest) {
  const { nextUrl } = request

  const session = await auth() // authjsからセッション情報を取得

  const isLoggedIn = !!session
  const isAdmin = session?.user?.role === 'ADMIN'

  const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix)
  const isAccountRoute = nextUrl.pathname.startsWith(accountRoutes)
  const isMyProgramsRoute = nextUrl.pathname.startsWith(myProgramsRoutes)
  const isAdminRoute = nextUrl.pathname.startsWith(adminRoutes)

  if (isApiAuthRoute) {
    return null
  }

  // ログインしていない場合で、アカウントルートもしくはマイプログラムルートにアクセスした場合の制御
  if (!isLoggedIn && (isAccountRoute || isMyProgramsRoute)) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Admin権限を持っていないユーザーがAdminルートにアクセスした場合の制御
  if (!isAdmin && isAdminRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // ログインしていない場合で、制限がかかっているルートにアクセスした場合の制御
  if (!isLoggedIn && invalidRoutes.includes(nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return null
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}

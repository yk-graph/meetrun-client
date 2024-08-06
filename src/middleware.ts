import { NextResponse, NextRequest } from 'next/server'

import { auth } from '@/lib/auth'

const accountRoutes = '/account' // アカウントに関連するルートのプレフィックス
const apiAuthPrefix = '/api/auth' // 	API認証に使用されるルートのプレフィックス

export async function middleware(request: NextRequest) {
  const { nextUrl } = request

  const session = await auth() // authjsからセッション情報を取得

  const isLoggedIn = !!session
  const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix)
  const isAccountRoute = nextUrl.pathname.startsWith(accountRoutes)

  if (isApiAuthRoute) {
    return null
  }

  // ログインしていない場合で、アカウントルートに該当するページにアクセスした場合の制御
  if (!isLoggedIn && isAccountRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return null
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}

import { NextResponse, NextRequest } from 'next/server'

import { auth } from '@/lib/auth'

const accountRoutes = '/account' // アカウントに関連するルートのプレフィックス
const adminRoutes = '/admin' // アドミンに関連するルートのプレフィックス
const apiAuthPrefix = '/api/auth' // 	API認証に使用されるルートのプレフィックス

export async function middleware(request: NextRequest) {
  const { nextUrl } = request

  const session = await auth() // authjsからセッション情報を取得

  const isLoggedIn = !!session
  const isAdmin = session?.user?.role === 'ADMIN'

  console.log('isLoggedIn', isLoggedIn)
  console.log('isAdmin', isAdmin)

  const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix)
  const isAccountRoute = nextUrl.pathname.startsWith(accountRoutes)
  const isAdminRoute = nextUrl.pathname.startsWith(adminRoutes)

  if (isApiAuthRoute) {
    return null
  }

  // ログインしていない場合で、アカウントルートに該当するページにアクセスした場合の制御
  if (!isLoggedIn && isAccountRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Admin権限を持っていないユーザーがAdminルートにアクセスした場合の制御
  if (!isAdmin && isAdminRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return null
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}

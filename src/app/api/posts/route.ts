import { getAllPosts } from '@/services/post'
import { getAuthUser } from '@/services/user'
import { NextRequest, NextResponse } from 'next/server'

// POST情報の取得
export async function GET(req: NextRequest) {
  try {
    // 現在のユーザーを取得して、ユーザーが存在しない場合は未ログインとしてエラーを返す
    const user = await getAuthUser()

    if (!user) {
      return new NextResponse('認証エラーです', { status: 401 })
    }

    const posts = await getAllPosts()
    const filteredPosts = posts ? posts.filter((post) => post.user.id === user.id) : null

    return NextResponse.json({ message: 'POST一覧情報取得', posts: filteredPosts })
  } catch (error) {
    console.log('[POSTS_GET]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

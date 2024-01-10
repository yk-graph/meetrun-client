import { NextRequest, NextResponse } from 'next/server'

// プログラム情報の取得
export async function GET(req: NextRequest) {
  try {
    // const prefecture = req.nextUrl.searchParams.get('prefecture')
    // const cities = req.nextUrl.searchParams.getAll('city')
    // const categories = req.nextUrl.searchParams.getAll('category')
    // const keywords = req.nextUrl.searchParams.get('keyword')?.split(/[\s\u3000]+/) // 文字列内に半角もしくは全角のスペースがある場合は分割する

    // console.log('prefecture >>> ', prefecture)
    // console.log('cities >>> ', cities)
    // console.log('categories >>> ', categories)
    // console.log('keywords >>> ', keywords)
    return NextResponse.json({ message: 'プログラム一覧情報取得' })
  } catch (error) {
    console.log('[PROGRAMS_GET]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

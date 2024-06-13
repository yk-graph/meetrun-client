import { getAllPosts } from '@/services/post'
import { getAuthUser } from '@/services/user'
import { FirstViewSection, PostIndexSection } from './_sections'

interface SearchParams {
  dateTerm: 'afterNow' | 'today' | 'tomorrow' | 'week' | 'month' | 'all'
  statusTerm: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL'
  date?: string
  pref?: number
  city?: number
}

// [Tips] サーバーコンポーネントでクエリパラメータを取得する方法 | searchParams を使う
export default async function TopPage({ searchParams }: { searchParams: SearchParams }) {
  const posts = await getAllPosts({ ...searchParams })
  const user = await getAuthUser()

  return (
    <>
      <FirstViewSection />
      <PostIndexSection user={user} posts={posts} />
    </>
  )
}

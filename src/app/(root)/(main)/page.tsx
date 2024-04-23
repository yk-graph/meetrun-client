/*
  [Tips] ★ サーバーコンポーネント側でsearchParamsを使うと、下記のエラーになるケースの対処法
  Dynamic server usage: Page couldn't be rendered statically because it used `searchParams.userId`
  　↓
  動的にsearchParamsを取得しようとしたが失敗したケースで出るエラー
  　↓
  [Tips] force-dynamic を指定して動的にsearchParamsの値を取得する方法
  https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config
*/
export const dynamic = 'force-dynamic'

import { getAllPosts } from '@/services/post'
import { getAuthUser } from '@/services/user'
import { FirstViewSection, PostIndexSection } from './_sections'

interface SearchParams {
  dateTerm: 'afterNow' | 'today' | 'tomorrow' | 'week' | 'month' | 'all'
  statusTerm: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL'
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

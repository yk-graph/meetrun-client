export const revalidate = 0

import { getAllPosts } from '@/services/post'
import { getAuthUser } from '@/services/user'
import { FirstViewSection, PostIndexSection } from './_sections'

export default async function TopPage() {
  const posts = await getAllPosts({ dateTerm: 'all' })
  const user = await getAuthUser()

  return (
    <>
      <FirstViewSection />
      <PostIndexSection user={user} posts={posts} />
    </>
  )
}

export const revalidate = 0

import { getAllPosts } from '@/services/post'
import { FirstViewSection, PostIndexSection } from './_sections'

export default async function TopPage() {
  const posts = await getAllPosts()

  return (
    <>
      <FirstViewSection />
      <PostIndexSection posts={posts} />
    </>
  )
}

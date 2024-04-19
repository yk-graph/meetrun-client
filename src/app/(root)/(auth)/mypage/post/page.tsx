import { Suspense } from 'react'
import { redirect } from 'next/navigation'

import { FirstViewSection, PostIndexSection } from '@/components/mypage'
import { getAllPosts } from '@/services/post'
import { getAuthUser } from '@/services/user'

export default async function PostPage() {
  const user = await getAuthUser() // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがundefinedの場合は考慮しなくて良い

  if (!user) {
    redirect('/')
  }

  const posts = await getAllPosts()
  const filteredPosts = posts ? posts.filter((post) => post.user.id === user.id) : null

  return (
    <>
      <FirstViewSection user={user!} />
      <PostIndexSection title="投稿した運動" subTitle="my post active" type="post" user={user!} posts={filteredPosts} />
    </>
  )
}

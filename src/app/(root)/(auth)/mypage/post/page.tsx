import { redirect } from 'next/navigation'

import { FirstViewSection, PostIndexSection } from '@/components/profile'
import { auth } from '@/lib/auth'
import { getAllPosts } from '@/services/post'
import { getUserById } from '@/services/user'

export default async function PostPage() {
  const session = await auth()
  const user = session && (await getUserById(session.user.id)) // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがundefinedの場合は考慮しなくて良い

  const posts = await getAllPosts()
  const filteredPosts = posts ? posts.filter((post) => post.user.id === user!.id) : null

  if (!user) {
    redirect('/')
  }

  return (
    <>
      <FirstViewSection user={user!} />
      <PostIndexSection title="投稿した運動" subTitle="my post active" user={user!} posts={filteredPosts} />
    </>
  )
}

import { redirect } from 'next/navigation'

import { FirstViewSection, PostIndexSection } from '@/components/profile'
import { auth } from '@/lib/auth'
import { getAllPosts, getEntryPostsByUser } from '@/services/post'
import { getUserById } from '@/services/user'

export default async function MeetPage() {
  const session = await auth()
  const user = session && (await getUserById(session.user.id)) // AccountLayoutでsessionがnullの場合はリダイレクトされるため、ここでsessionがundefinedの場合は考慮しなくて良い

  if (!user) {
    redirect('/')
  }

  const posts = await getEntryPostsByUser(user.id)

  return (
    <>
      <FirstViewSection user={user!} />
      <PostIndexSection title="エントリーした運動" subTitle="my entry meet" type="meet" user={user!} posts={posts} />
    </>
  )
}

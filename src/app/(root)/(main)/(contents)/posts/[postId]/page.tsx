import dynamic from 'next/dynamic'

import NotFound from '@/app/not-found'
import { getPostById } from '@/services/post'
import { getAuthUser } from '@/services/user'
import { EntryUsersSection, FirstViewSection, OrganizerSection } from './_sections'

const MapSection = dynamic(() => import('./_sections/map'), {
  ssr: false,
})

export default async function PostDetailPage({ params }: { params: { postId: string } }) {
  const post = await getPostById(params.postId)
  const user = await getAuthUser()

  if (!post) {
    return <NotFound />
  }

  return (
    <>
      <FirstViewSection type="new" post={post} isLogin={!!user} isOrganizer={post.userId === user?.id} />
      <OrganizerSection post={post} />
      <EntryUsersSection />
      <MapSection post={post} />
    </>
  )
}

import dynamic from 'next/dynamic'
import { redirect } from 'next/navigation'

import NotFound from '@/app/not-found'
import { getPostById } from '@/services/post'
import { getAuthUser } from '@/services/user'
import { EditDetailSection, EntryUsersSection, FirstViewSection } from '../_sections'

const MapSection = dynamic(() => import('../_sections/map'), {
  ssr: false,
})

export default async function PostDetailEditPage({ params }: { params: { postId: string } }) {
  const post = await getPostById(params.postId)
  const user = await getAuthUser()

  if (!post) {
    return <NotFound />
  }

  if (post.userId !== user?.id) {
    redirect(`/posts/${params.postId}`)
  }

  return (
    <>
      <FirstViewSection type="edit" post={post} isLogin={!!user} isOrganizer={post.userId === user?.id} />
      <EditDetailSection post={post} />
    </>
  )
}

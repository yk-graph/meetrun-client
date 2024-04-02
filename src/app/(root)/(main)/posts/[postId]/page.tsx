import { getPostById } from '@/services/post'

export default async function PostDetailPage({ params }: { params: { postId: string } }) {
  const post = await getPostById(params.postId)

  return (
    <div>
      <h1>{post.title}</h1>
    </div>
  )
}

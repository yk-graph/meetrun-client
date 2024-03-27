'use client'

import { useCallback, useState } from 'react'

import { HeadingWithSubtitle, SwitchButton } from '@/components/common'
import { PostCard, PostWrapper } from '@/components/post'
import { Post } from '@/types/post'
import { SafeUser } from '@/types/safe-user'

interface PostIndexProps {
  user: SafeUser | null
  posts: Post[] | null
}

const PostIndexSection = ({ user, posts }: PostIndexProps) => {
  const [viewType, setViewType] = useState<'list' | 'map'>('list')

  const handleClickViewType = useCallback(() => {
    setViewType((prev) => (prev === 'list' ? 'map' : 'list'))
  }, [])

  return (
    <div className="pt-[520px] md:pt-[480px] pb-10">
      <HeadingWithSubtitle title="let's meet" subtitle="一緒に運動できる人を探す" />
      <SwitchButton viewType={viewType} disabled={false} onClick={handleClickViewType} className="mb-8" />

      <div className="w-full">
        {posts ? (
          <PostWrapper>
            {posts.map((post) => (
              <PostCard key={post.id} user={user} post={post} />
            ))}
          </PostWrapper>
        ) : (
          <p className="text-lg text-center font-bold">検索にヒットしたポストがありません</p>
        )}
      </div>
    </div>
  )
}

export default PostIndexSection

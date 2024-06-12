'use client'

import { useCallback, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

import { HeadingWithSubtitle, SwitchButton } from '@/components/common'
import { PostCard, PostWrapper } from '@/components/post'
import { Post, SafeUser } from '@/types'

interface PostIndexProps {
  user: SafeUser | null
  posts: Post[] | null
}

const Map = dynamic(() => import('./map'), {
  ssr: false,
})

const PostIndexSection = ({ user, posts }: PostIndexProps) => {
  const [viewType, setViewType] = useState<'list' | 'map'>('list')
  const [center, setCenter] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCenter({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      (error) => {
        console.error('位置情報の取得に失敗しました', error)
      }
    )
  }, [])

  const handleClickViewType = useCallback(() => {
    setViewType((prev) => (prev === 'list' ? 'map' : 'list'))
  }, [])

  return (
    <div className="pt-[520px] md:pt-[480px] pb-10">
      <HeadingWithSubtitle title="let's meet" subtitle="一緒に運動できる人を探す" />
      <SwitchButton viewType={viewType} disabled={false} onClick={handleClickViewType} className="mb-8" />

      <div className="w-full">
        {viewType === 'list' ? (
          posts ? (
            <PostWrapper>
              {posts.map((post) => (
                <PostCard key={post.id} user={user} post={post} />
              ))}
            </PostWrapper>
          ) : (
            <p className="text-lg text-center font-bold">検索にヒットしたポストがありません</p>
          )
        ) : (
          <div className="h-[480px] md:h-[640px]">
            <Map user={user} posts={posts} center={center} />
          </div>
        )}
      </div>
    </div>
  )
}

export default PostIndexSection

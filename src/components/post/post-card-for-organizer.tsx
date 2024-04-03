'use client'

import { MouseEventHandler } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { MeetConfirm } from '@/components/meet'
import { PostAttendees } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Category } from '@/enums'
import { useDateTime } from '@/hooks'
import { cn } from '@/lib/utils'
import { useMeetModal } from '@/stores'
import { Post } from '@/types/post'
import { SafeUser } from '@/types/safe-user'

interface PostCarForOrganizerProps {
  user: SafeUser
  post: Post
}

const PostCarForOrganizer = ({ user, post }: PostCarForOrganizerProps) => {
  const router = useRouter()
  const meetModal = useMeetModal()
  const { exchangeJaDate } = useDateTime()

  // POST詳細ページへ遷移
  const handleClickPost = () => {
    router.push(`/posts/${post.id}`)
  }

  // 参加者を表示するモーダルを開く
  const handleClickAttendees: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation()
    meetModal.onOpen()
    meetModal.setContent(<PostAttendees post={post} />)
  }

  // ステータスを変更するモーダルを開く
  const handleClickStatus: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation()
    meetModal.onOpen()
    meetModal.setContent(<MeetConfirm userId={user.id} post={post} />)
  }

  return (
    <div
      key={post.id}
      className="bg-white shadow-md rounded-md cursor-pointer transition hover:-translate-y-0.5 duration-300 ease-in-out"
      onClick={handleClickPost}
    >
      {/* Post上部 */}
      <div className="relative w-full h-32">
        {post.image ? (
          <>
            <Image
              src={post.image || `/images/sample-post/${post.postCategories[0].categoryId}/image-0.jpg`}
              alt={post.title}
              fill
              sizes="100%"
              className="object-cover rounded-t-md"
            />
            <div className="absolute z-10 h-full w-full bg-black/25 rounded-t-md" />
            <div
              className={cn(
                'absolute z-20 h-full w-full flex flex-col justify-center items-center text-white font-bold',
                post.postCategories.length !== 0 && 'pb-2'
              )}
            >
              <p>{exchangeJaDate({ date: post.startDate })}~</p>
              <p>@{post.place}</p>
            </div>
            <div className="absolute bottom-1 right-1 z-20 flex flex-wrap justify-end gap-x-2">
              {post.postCategories.map((category) => (
                <div key={category.categoryId} className="text-xs text-white font-bold">
                  #{Category[category.categoryId]}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="w-40 h-40 bg-gray-200" />
        )}
      </div>

      {/* Post下部 */}
      <div className="h-48 p-4 flex flex-col gap-4">
        <div className="flex-1 text-ellipsis line-clamp-2 leading-normal">{post.title}</div>

        {/* 投稿者情報 + EntryButton */}
        <div className="flex flex-col gap-4">
          {/* 参加者情報 */}
          {post.meets.length !== 0 ? (
            <Button size="sm" variant="ghost" onClick={handleClickAttendees}>
              <span className="font-bold">{post.meets.length}人 が参加！</span>
            </Button>
          ) : (
            <p className="text-sm text-center leading-9 h-9">参加者はいません</p>
          )}
          {/* EntryButton */}
          <Button size="sm" onClick={handleClickStatus}>
            ステータスを変更
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PostCarForOrganizer
